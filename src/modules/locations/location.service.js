const AppError = require("../../shared/errors/AppError");

class LocationService {
  constructor(locationRepository) {
    this.locationRepository = locationRepository;
  }

  async createLocation(data) {
    const preparedData = this.prepareLocationData(data);

    this.validateLocationData(preparedData);

    const existingLocation = await this.locationRepository.findByName(
      preparedData.name,
    );

    if (existingLocation) {
      throw new AppError("Локація з такою назвою вже існує.", 409);
    }

    const location = await this.locationRepository.createLocation(preparedData);

    return this.formatLocationResponse(location);
  }

  async getAllLocations(filters = {}) {
    this.validateFilters(filters);

    const locations = await this.locationRepository.findAllAlphabetically({
      search: filters.search?.trim() || null,
    });

    return {
      search: filters.search || null,
      locationsCount: locations.length,
      locations: locations.map((location) =>
        this.formatLocationResponse(location),
      ),
    };
  }

  async getLocationById(id) {
    if (!id) {
      throw new AppError("ID локації є обов’язковим.", 400);
    }

    const location = await this.locationRepository.findById(id);

    if (!location) {
      throw new AppError("Локацію не знайдено.", 404);
    }

    return this.formatLocationResponse(location);
  }

  async updateLocation(id, data) {
    if (!id) {
      throw new AppError("ID локації є обов’язковим.", 400);
    }

    const location = await this.locationRepository.findById(id);

    if (!location) {
      throw new AppError("Локацію не знайдено.", 404);
    }

    const preparedData = this.prepareLocationData(data, true);

    this.validateLocationData(preparedData, true);

    if (preparedData.name && preparedData.name !== location.name) {
      const existingLocation = await this.locationRepository.findByName(
        preparedData.name,
      );

      if (existingLocation) {
        throw new AppError("Локація з такою назвою вже існує.", 409);
      }
    }

    const updatedLocation = await this.locationRepository.updateLocation(
      id,
      preparedData,
    );

    return this.formatLocationResponse(updatedLocation);
  }

  async deleteLocation(id) {
    if (!id) {
      throw new AppError("ID локації є обов’язковим.", 400);
    }

    const location = await this.locationRepository.findById(id);

    if (!location) {
      throw new AppError("Локацію не знайдено.", 404);
    }

    await this.locationRepository.deleteLocation(id);

    return {
      id,
      message: "Локацію успішно видалено.",
    };
  }

  async findOrCreateLocationByName(name) {
    const preparedName = name?.trim();

    if (!preparedName) {
      return null;
    }

    const existingLocation =
      await this.locationRepository.findByName(preparedName);

    if (existingLocation) {
      return existingLocation;
    }

    return await this.locationRepository.createLocation({
      name: preparedName,
    });
  }

  prepareLocationData(data, isUpdate = false) {
    const preparedData = {};

    if (!isUpdate || data.name !== undefined) {
      preparedData.name = data.name?.trim();
    }

    return preparedData;
  }

  validateLocationData(data, isUpdate = false) {
    if (!isUpdate && !data.name) {
      throw new AppError("Назва локації є обов’язковою.", 400);
    }

    if (data.name !== undefined && !data.name) {
      throw new AppError("Назва локації не може бути порожньою.", 400);
    }

    if (data.name && data.name.length < 2) {
      throw new AppError(
        "Назва локації має містити щонайменше 2 символи.",
        400,
      );
    }
  }

  validateFilters(filters) {
    if (filters.search && filters.search.trim().length < 2) {
      throw new AppError(
        "Пошуковий запит має містити щонайменше 2 символи.",
        400,
      );
    }
  }

  formatLocationResponse(location) {
    const plainLocation = location.toJSON ? location.toJSON() : location;

    return {
      id: plainLocation.id,
      name: plainLocation.name,
      createdAt: plainLocation.createdAt,
      updatedAt: plainLocation.updatedAt,
    };
  }
}

module.exports = LocationService;
