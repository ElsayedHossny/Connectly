/**
 * ===================== Create Document ==================
 * create
 * insertMany
 * save
 * ===================== Read Document ==================
 * find
 * findOne
 * findById
 * ===================== Update Document ==================
 * updateOne
 * findOneAndUpdate
 * findByIdAndUpdate
 * save
 * ** updateMany
 * ===================== Delete Document ==================
 * deleteOne
 * findOneAnddelete
 * findByIdAnddelete
 * ** deleteMany
 */

import mongoose, {
  Model,
  ProjectionType,
  QueryFilter,
  QueryOptions,
  Types,
} from "mongoose";
import {
  IFindByIdAndUpdate,
  IFindDocument,
  IFindOneAndUpdate,
} from "../../common/Types/interface.type";

export abstract class BaseRepository<TDocument> {
  constructor(protected model: Model<TDocument>) {}

  // CREATE
  createOneDocument(data: Partial<TDocument>): Promise<TDocument> {
    return this.model.create(data);
  }
  createManyDocument(arraydata: Array<TDocument>) {
    return this.model.insertMany(arraydata);
  }

  // READ
  findDocumentById({
    _id,
    projection,
  }: {
    _id: Types.ObjectId;
    projection?: ProjectionType<TDocument>;
  }) {
    return this.model.findById(_id, projection);
  }

  findOneDocument({ filters, options }: IFindDocument<TDocument>) {
    return this.model.findOne(filters);
  }

  // findOneDocument({ filters, options }: IFindDocument<TDocument>) {
  //   if (options.populate) {
  //     return this.model
  //       .findOne(filters)
  //       .populate(options.populate || [])
  //       .limit(options.limit)
  //       .skip(options.skip);
  //   }
  //   return this.model.findOne(filters);
  // }

  // findAllDocuments({ filters, options }: IFindDocument<TDocument>) {
  //   if (options.populate) {
  //     return this.model
  //       .find(filters)
  //       .populate(
  //         Array.isArray(options.populate)
  //           ? options.populate
  //           : [options.populate],
  //       )
  //       .limit(options.limit)
  //       .skip(options.skip);
  //   }
  //   return this.model.find(filters).limit(options.limit).skip(options.skip);
  // }

  countOfDocuments(filters: QueryFilter<TDocument>) {
    return this.model.countDocuments(filters);
  }

  // UPDATE
  findOneAndUpdateDocument({
    filter,
    update,
    options,
  }: IFindOneAndUpdate<TDocument>) {
    return this.model.findOneAndUpdate(filter, update, options);
  }

  findByIdAndUpdateDocument({
    id,
    update,
    options = {},
  }: IFindByIdAndUpdate<TDocument>) {
    return this.model.findByIdAndUpdate(id, update, options);
  }

  // DELETE
  findOneAndDeleteDocument(filters: QueryFilter<TDocument>) {
    return this.model.findOneAndDelete(filters);
  }

  findByIdAndDeleteDocument(_id: mongoose.Schema.Types.ObjectId) {
    return this.model.findByIdAndDelete(_id);
  }
}
