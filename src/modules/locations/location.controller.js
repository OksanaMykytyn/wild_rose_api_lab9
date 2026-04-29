class LocationController {
  constructor(locationService) {
    this.locationService = locationService;

    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async create(req, res) {
    const location = await this.locationService.createLocation(req.body);

    return res.status(201).json({
      success: true,
      message: "Локацію успішно створено.",
      data: location,
    });
  }

  async getAll(req, res) {
    const result = await this.locationService.getAllLocations(req.query);

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async getById(req, res) {
    const location = await this.locationService.getLocationById(req.params.id);

    return res.status(200).json({
      success: true,
      data: location,
    });
  }

  async update(req, res) {
    const location = await this.locationService.updateLocation(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Локацію успішно оновлено.",
      data: location,
    });
  }

  async delete(req, res) {
    const result = await this.locationService.deleteLocation(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        id: result.id,
      },
    });
  }
}

module.exports = LocationController;
