process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret-for-ci-only";

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");

let app, mongod, adminToken, clientTokenA, clientAId, clientBId, projectAId, pricingId, internshipId;

const auth = (token) => ({ Authorization: `Bearer ${token}` });

before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  app = require("../server");
  const Admin = require("../models/Admin");
  const { hashPassword } = require("../utils/security");
  await Admin.create({
    name: "Test Admin",
    email: "admin@test.local",
    password: await hashPassword("admin-password-123"),
  });
});

after(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

test("health endpoint responds", async () => {
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
});

test("admin login rejects bad credentials and accepts good ones", async () => {
  const bad = await request(app)
    .post("/api/auth/admin/login")
    .send({ email: "admin@test.local", password: "wrong-password" });
  assert.equal(bad.status, 401);

  const ok = await request(app)
    .post("/api/auth/admin/login")
    .send({ email: "admin@test.local", password: "admin-password-123" });
  assert.equal(ok.status, 200);
  assert.ok(ok.body.token);
  assert.ok(!("password" in ok.body.admin));
  adminToken = ok.body.token;
});

test("internship submission validates input and stores application", async () => {
  const invalid = await request(app).post("/api/internships").send({ email: "not-an-email" });
  assert.equal(invalid.status, 400);

  const ok = await request(app)
    .post("/api/internships")
    .field("fullName", "Test Student")
    .field("email", "student@test.local")
    .field("college", "Test College")
    .field("skills", "React, Node")
    .attach("resume", Buffer.from("%PDF-1.4 test"), { filename: "resume.pdf", contentType: "application/pdf" });
  assert.equal(ok.status, 201);
  internshipId = ok.body.application._id;
  assert.deepEqual(ok.body.application.skills, ["React", "Node"]);
});

test("internship file-type validation rejects executables", async () => {
  const res = await request(app)
    .post("/api/internships")
    .field("fullName", "Bad Upload")
    .field("email", "bad@test.local")
    .attach("resume", Buffer.from("MZ"), { filename: "evil.exe", contentType: "application/x-msdownload" });
  assert.equal(res.status, 400);
});

test("internship admin routes require admin auth", async () => {
  const anon = await request(app).get("/api/internships");
  assert.equal(anon.status, 401);
  const ok = await request(app).get("/api/internships").set(auth(adminToken));
  assert.equal(ok.status, 200);
  assert.ok(ok.body.applications.length >= 1);
  const resume = await request(app).get(`/api/internships/${internshipId}/resume`).set(auth(adminToken));
  assert.equal(resume.status, 200);
});

test("pricing submission, approval creates invited client exactly once, no secrets leaked", async () => {
  const created = await request(app)
    .post("/api/pricing")
    .send({ name: "Ravi Kumar", email: "ravi@restaurant.test", company: "Ravi Mess", projectType: "Penny Perks POS", city: "Coimbatore" });
  assert.equal(created.status, 201);
  pricingId = created.body.request._id;

  const approved = await request(app).post(`/api/pricing/${pricingId}/approve`).set(auth(adminToken)).send({});
  assert.equal(approved.status, 200);
  assert.equal(approved.body.client.status, "Invited");
  assert.ok(!("password" in approved.body.client));
  assert.ok(!("inviteTokenHash" in approved.body.client));
  assert.ok(!("generatedPassword" in approved.body));
  clientAId = approved.body.client._id;

  const again = await request(app).post(`/api/pricing/${pricingId}/approve`).set(auth(adminToken)).send({});
  assert.equal(again.status, 200);
  assert.equal(again.body.client._id, clientAId, "duplicate approval must not create a second client");

  const Client = require("../models/Client");
  assert.equal(await Client.countDocuments({ email: "ravi@restaurant.test" }), 1);
});

test("invited client sets password via one-time token and logs in", async () => {
  const Client = require("../models/Client");
  const { createOneTimeToken } = require("../utils/security");
  const { token, hash, expiresAt } = createOneTimeToken();
  await Client.findByIdAndUpdate(clientAId, { inviteTokenHash: hash, inviteExpires: expiresAt });

  const bad = await request(app).post("/api/auth/set-password").send({ token: "deadbeef", newPassword: "client-password-123" });
  assert.equal(bad.status, 400);

  const ok = await request(app)
    .post("/api/auth/set-password")
    .send({ token, newPassword: "client-password-123" });
  assert.equal(ok.status, 200);

  const login = await request(app)
    .post("/api/auth/client/login")
    .send({ email: "ravi@restaurant.test", password: "client-password-123" });
  assert.equal(login.status, 200);
  clientTokenA = login.body.token;
});

test("second client + projects, and strict client data isolation", async () => {
  const Client = require("../models/Client");
  const { hashPassword } = require("../utils/security");
  const b = await Client.create({
    name: "Other Client",
    email: "other@test.local",
    password: await hashPassword("other-password-123"),
    status: "Active",
  });
  clientBId = b._id;

  const pa = await request(app)
    .post("/api/projects").set(auth(adminToken))
    .send({ client: clientAId, name: "POS rollout A", status: "Active", progress: 40, milestones: [{ title: "Install", status: "In Progress" }] });
  assert.equal(pa.status, 201);
  projectAId = pa.body.project._id;
  assert.equal(pa.body.project.internalNotes !== undefined, true);

  const pb = await request(app)
    .post("/api/projects").set(auth(adminToken))
    .send({ client: clientBId, name: "POS rollout B", status: "Planned" });
  assert.equal(pb.status, 201);

  const listA = await request(app).get("/api/projects").set(auth(clientTokenA));
  assert.equal(listA.status, 200);
  assert.equal(listA.body.projects.length, 1);
  assert.equal(listA.body.projects[0].name, "POS rollout A");
  assert.ok(!("internalNotes" in listA.body.projects[0]), "clients must not see internal notes");

  const steal = await request(app).get(`/api/projects/${pb.body.project._id}`).set(auth(clientTokenA));
  assert.equal(steal.status, 403);

  const clientSideApprove = await request(app).post(`/api/pricing/${pricingId}/approve`).set(auth(clientTokenA)).send({});
  assert.equal(clientSideApprove.status, 403);
});

test("project status update notifies client; notifications can be read; dashboards scope data", async () => {
  const upd = await request(app)
    .patch(`/api/projects/${projectAId}`).set(auth(adminToken))
    .send({ status: "Completed", progress: 100 });
  assert.equal(upd.status, 200);

  const notifs = await request(app).get("/api/notifications").set(auth(clientTokenA));
  assert.equal(notifs.status, 200);
  assert.ok(notifs.body.notifications.some((n) => n.type === "project_updated"));

  const clientDash = await request(app).get("/api/dashboard/client").set(auth(clientTokenA));
  assert.equal(clientDash.status, 200);
  assert.equal(clientDash.body.stats.totalProjects, 1);
  assert.equal(clientDash.body.stats.completedProjects, 1);

  const adminDash = await request(app).get("/api/dashboard/admin").set(auth(adminToken));
  assert.equal(adminDash.status, 200);
  assert.equal(adminDash.body.stats.totalProjects, 2);
  assert.equal(adminDash.body.stats.pendingPricingRequests, 0);
});

test("content CMS: jobs/team/posts are draft-by-default and published items are public", async () => {
  const job = await request(app)
    .post("/api/content/admin/jobs").set(auth(adminToken))
    .send({ title: "Software Engineering Intern", isPublished: true });
  assert.equal(job.status, 201);

  const postDraft = await request(app)
    .post("/api/content/admin/posts").set(auth(adminToken))
    .send({ slug: "hello", title: "Hello", type: "News", status: "Draft" });
  assert.equal(postDraft.status, 201);

  const publicJobs = await request(app).get("/api/content/jobs");
  assert.equal(publicJobs.body.items.length, 1);
  const publicPosts = await request(app).get("/api/content/posts");
  assert.equal(publicPosts.body.posts.length, 0, "drafts must not be public");
});

test("new requests route to help@ and applications route to hr@ (local SMTP capture)", async () => {
  const net = require("node:net");
  const recipients = [];
  const messages = [];
  const smtp = net.createServer((socket) => {
    socket.setEncoding("utf8");
    socket.write("220 localhost ESMTP\r\n");
    let buffer = "";
    let inData = false;
    let data = "";
    socket.on("data", (chunk) => {
      buffer += chunk;
      let idx;
      while ((idx = buffer.indexOf("\r\n")) !== -1) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        if (inData) {
          if (line === ".") {
            inData = false;
            messages.push(data);
            data = "";
            socket.write("250 OK\r\n");
          } else {
            data += `${line}\r\n`;
          }
          continue;
        }
        if (/^(EHLO|HELO)/i.test(line)) socket.write("250 localhost\r\n");
        else if (/^MAIL FROM/i.test(line)) socket.write("250 OK\r\n");
        else if (/^RCPT TO/i.test(line)) {
          recipients.push(line.replace(/^RCPT TO:\s*<?/i, "").replace(/>?\s*$/i, "").trim().toLowerCase());
          socket.write("250 OK\r\n");
        } else if (/^DATA/i.test(line)) {
          inData = true;
          socket.write("354 End data with <CR><LF>.<CR><LF>\r\n");
        } else if (/^QUIT/i.test(line)) {
          socket.write("221 Bye\r\n");
          socket.end();
        } else {
          socket.write("250 OK\r\n");
        }
      }
    });
  });
  await new Promise((resolve) => smtp.listen(0, "127.0.0.1", resolve));
  const prevEnv = {
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    MAIL_FROM: process.env.MAIL_FROM,
  };
  process.env.SMTP_HOST = "127.0.0.1";
  process.env.SMTP_PORT = String(smtp.address().port);
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  try {
    const pricing = await request(app).post("/api/pricing").send({
      name: "Routing Check",
      email: "routing-check@test.local",
      company: "Test Mess",
      projectType: "Penny Perks POS",
      source: "demo",
    });
    assert.equal(pricing.status, 201);

    const application = await request(app)
      .post("/api/internships")
      .field("fullName", "Routing Applicant")
      .field("email", "routing-applicant@test.local")
      .field("position", "Design Intern");
    assert.equal(application.status, 201);
    internshipId = application.body.application._id;

    assert.ok(recipients.includes("help@pennyperks.in"), `general request should route to help@: ${recipients.join(", ")}`);
    assert.ok(recipients.includes("hr@pennyperks.in"), `career application should route to hr@: ${recipients.join(", ")}`);
    assert.ok(recipients.includes("routing-check@test.local"), "submitter should still receive their confirmation");
    assert.ok(recipients.includes("routing-applicant@test.local"), "applicant should still receive their confirmation");
    assert.ok(!recipients.some((r) => r === "sales@pennyperks.in" || r === "hello@pennyperks.in"), "legacy addresses must not be used");
    assert.ok(messages.some((m) => /^To: help@pennyperks\.in/im.test(m) && /^Reply-To: routing-check@test\.local/im.test(m)));
    assert.ok(messages.some((m) => /^To: hr@pennyperks\.in/im.test(m) && /^Reply-To: routing-applicant@test\.local/im.test(m)));
  } finally {
    Object.entries(prevEnv).forEach(([key, value]) => {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
    await new Promise((resolve) => smtp.close(resolve));
  }
});
