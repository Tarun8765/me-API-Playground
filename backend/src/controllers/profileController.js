import Profile from "../models/Profile.js";

// Get profile
export const getProfile = async (req, res) => {
  const profile = await Profile.findOne();
  res.json(profile);
};

// Create profile
export const createProfile = async (req, res) => {
  const profile = new Profile(req.body);
  await profile.save();
  res.status(201).json(profile);
};

// Update profile
export const updateProfile = async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, { new: true });
  res.json(profile);
};

// Query projects by skill
export const getProjectsBySkill = async (req, res) => {
  const { skill } = req.query;
  const profile = await Profile.findOne({ skills: skill });
  res.json(profile?.projects || []);
};

// Search across skills + projects
export const search = async (req, res) => {
  const { q } = req.query;
  const profile = await Profile.findOne();
  const results = {
    skills: profile.skills.filter((s) =>
      s.toLowerCase().includes(q.toLowerCase())
    ),
    projects: profile.projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.description.toLowerCase().includes(q.toLowerCase())
    ),
  };
  res.json(results);
};
