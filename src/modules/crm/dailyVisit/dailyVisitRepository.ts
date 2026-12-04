
import mongoose from "mongoose";
import DailyVisit, { DailyVisitDocument } from "../../../models/dailyVisitModel";


export const create = async (
    data: Partial<DailyVisitDocument>,
    session?: mongoose.ClientSession,
): Promise<DailyVisitDocument> => {
    const dailyVisit = new DailyVisit(data);
    return dailyVisit.save({ session });
};

export const findById = async (
    id: string,
    session?: mongoose.ClientSession,
): Promise<DailyVisitDocument | null> => {
    return DailyVisit.findOne({
        _id: id,
        isDeleted: false,
    })
        .session(session ?? null)
        .exec();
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
  session?: mongoose.ClientSession,
): Promise<DailyVisitDocument[]> => {
  const {
    fromDate,
    toDate,
    salesman,
    shipmentCategory,
    positionPossibility,
    search,
    sortBy,
  } = filters;

  const query: any = {
    isDeleted: false,
  };


  if (fromDate || toDate) {
    query.date = {};

    if (fromDate) {
      query.date.$gte = new Date(fromDate);
    }

    if (toDate) {
      const endDate = new Date(toDate);
      endDate.setHours(23, 59, 59, 999);
      query.date.$lte = endDate;
    }
  }


  if (salesman && salesman !== "All") {
    query.salesman = salesman;
  }


  if (shipmentCategory && shipmentCategory !== "All") {
    query.shipmentCategory = shipmentCategory;
  }


  if (positionPossibility && positionPossibility !== "All") {
    query.positionPossibility = positionPossibility;
  }

  let sort: any = {
    date: -1,
    createdAt: -1,
  };

  switch (sortBy) {
    case "date_oldest":
      sort = {
        date: 1,
        createdAt: 1,
      };
      break;

    case "priority":
      sort = {
        followUpPriority: 1,
      };
      break;

    case "lead_az":
      sort = {
        leadName: 1,
      };
      break;

    case "lead_za":
      sort = {
        leadName: -1,
      };
      break;

    default:
      sort = {
        date: -1,
        createdAt: -1,
      };
  }

  const visits = await DailyVisit.find(query)
    .populate("salesman", "name email mobile")
    .populate("country", "name")
    .sort(sort)
    .session(session ?? null)
    .lean();


  let filteredVisits = visits;

  if (search?.trim()) {
    const keyword = search.toLowerCase();

    filteredVisits = visits.filter((visit: any) => {
      return (
        visit.leadName?.toLowerCase().includes(keyword) ||
        visit.location?.toLowerCase().includes(keyword) ||
        visit.country?.name?.toLowerCase().includes(keyword)
      );
    });
  }

  return filteredVisits as DailyVisitDocument[];
};

export const updateById = async (
    id: string,
    data: Partial<DailyVisitDocument>,
    session?: mongoose.ClientSession,
): Promise<DailyVisitDocument | null> => {
    return DailyVisit.findOneAndUpdate(
        { _id: id, isDeleted: false },
        {
            $set: {
                ...data,
                userUpdatedDate: new Date(),
            },
        },
        {
            returnDocument: "after",
            runValidators: true,
            session,
        },
    ).exec();
};

export const deleteDailyVisit = async (
    id: string,
    deletedBy?: mongoose.Types.ObjectId,
    session?: mongoose.ClientSession,
): Promise<DailyVisitDocument | null> => {
    const updateData: Record<string, unknown> = {
        isDeleted: true,
        deletedAt: new Date(),
    };

    if (deletedBy) {
        updateData.deletedBy = deletedBy;
    }

    return DailyVisit.findOneAndUpdate(
        { _id: id, isDeleted: false },
        { $set: updateData },
        {
            returnDocument: "after",
            session,
        },
    ).exec();
};
