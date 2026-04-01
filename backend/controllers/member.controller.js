const Member = require("../models/member");

// POST
exports.createMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    const saved = await member.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET ALL
exports.getAllMembers = async (req, res) => {
  const members = await Member.find();
  res.json(members);
};

// GET BY ID
exports.getMemberById = async (req, res) => {
  const member = await Member.findById(req.params.id);
  res.json(member);
};