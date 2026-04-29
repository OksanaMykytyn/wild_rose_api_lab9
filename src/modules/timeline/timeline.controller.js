class TimelineController {
  constructor(timelineService) {
    this.timelineService = timelineService;

    this.getGlobalTimeline = this.getGlobalTimeline.bind(this);
  }

  async getGlobalTimeline(req, res) {
    const timeline = await this.timelineService.getGlobalTimeline(req.query);

    return res.status(200).json({
      success: true,
      data: timeline,
    });
  }
}

module.exports = TimelineController;
