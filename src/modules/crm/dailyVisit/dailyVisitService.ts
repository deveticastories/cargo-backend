
import mongoose from "mongoose";
import { DailyVisitDocument } from "../../../models/dailyVisitModel";
import * as dailyVisitRepository from "./dailyVisitRepository";

export const createDailyVisit = async (
  visitData: Partial<DailyVisitDocument>,
  createdBy: mongoose.Types.ObjectId,
): Promise<DailyVisitDocument> => {
  try {
    const visit = await dailyVisitRepository.create({
      ...visitData,
      createdBy,
      updatedBy: createdBy,
    });

    return visit;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to create daily visit",
    );
  }
};

export const updateDailyVisit = async (
  id: string,
  visitData: Partial<DailyVisitDocument>,
  updatedBy: mongoose.Types.ObjectId,
): Promise<DailyVisitDocument> => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid daily visit ID");
    }

    const visit = await dailyVisitRepository.updateById(
      id,
      {
        ...visitData,
        updatedBy,
      },
    );

    if (!visit) {
      throw new Error("Daily visit not found");
    }

    return visit;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to update daily visit",
    );
  }
};

export const getDailyVisitById = async (
  id: string,
): Promise<DailyVisitDocument | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid daily visit ID");
  }

  return dailyVisitRepository.findById(id);
};

interface DailyVisitFilters {
  fromDate?: string;
  toDate?: string;
  salesman?: string;
  shipmentCategory?: string;
  positionPossibility?: string;
  search?: string;
  sortBy?: string;
}

export const getAllDailyVisits = async (
  filters: DailyVisitFilters,
): Promise<DailyVisitDocument[]> => {
  return dailyVisitRepository.getAllDailyVisits(filters);
};

export const deleteDailyVisit = async (
  id: string,
  deletedBy: mongoose.Types.ObjectId,
): Promise<DailyVisitDocument> => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid daily visit ID");
    }

    const visit = await dailyVisitRepository.deleteDailyVisit(
      id,
      deletedBy,
    );

    if (!visit) {
      throw new Error("Daily visit not found");
    }

    return visit;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to delete daily visit",
    );
  }
};
