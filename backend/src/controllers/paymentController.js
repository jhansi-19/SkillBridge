const Payment = require('../models/Payment');
const Project = require('../models/Project');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { mockFundProject, mockReleasePayment } = require('../services/paymentService');
const { createNotification } = require('../services/notificationService');

exports.fundProject = asyncHandler(async (req, res) => {
  const amount = req.body.amount || (await Project.findById(req.params.projectId))?.budget;
  const { payment, project } = await mockFundProject(
    req.params.projectId,
    req.user._id,
    amount
  );

  const io = req.app.get('io');
  if (project.hiredFreelancer) {
    await createNotification({
      userId: project.hiredFreelancer,
      title: 'Project Funded',
      message: `Escrow funded $${amount} for "${project.title}"`,
      type: 'payment',
      link: `/projects/${project._id}`,
      io,
    });
  }

  res.json({ success: true, payment, project });
});

exports.releasePayment = asyncHandler(async (req, res) => {
  const { amount, milestoneId } = req.body;
  const { payment, project } = await mockReleasePayment(
    req.params.projectId,
    req.user._id,
    amount,
    milestoneId
  );

  if (project.hiredFreelancer) {
    await User.findByIdAndUpdate(project.hiredFreelancer, {
      $inc: { earnings: amount },
    });
  }

  const io = req.app.get('io');
  if (project.hiredFreelancer) {
    await createNotification({
      userId: project.hiredFreelancer,
      title: 'Payment Released',
      message: `$${amount} released for "${project.title}"`,
      type: 'payment',
      link: `/dashboard`,
      io,
    });
  }

  res.json({ success: true, payment, project });
});

exports.getPayments = asyncHandler(async (req, res) => {
  const query =
    req.user.role === 'admin'
      ? {}
      : { $or: [{ client: req.user._id }, { freelancer: req.user._id }] };

  const payments = await Payment.find(query)
    .populate('project', 'title')
    .sort('-createdAt')
    .limit(50);
  res.json({ success: true, payments });
});

exports.completeProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.projectId);
  if (!project) throw new ApiError(404, 'Project not found');
  if (project.client.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized');
  }

  project.status = 'completed';
  await project.save();

  if (project.hiredFreelancer) {
    await User.findByIdAndUpdate(project.hiredFreelancer, {
      $inc: { completedProjects: 1 },
    });
  }

  res.json({ success: true, project });
});

exports.addMilestone = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.projectId);
  if (!project) throw new ApiError(404, 'Project not found');
  if (project.client.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized');
  }

  project.milestones.push(req.body);
  await project.save();
  res.json({ success: true, project });
});
