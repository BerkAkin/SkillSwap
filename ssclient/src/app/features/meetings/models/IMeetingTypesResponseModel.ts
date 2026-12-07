import { IMeetingTypeModel } from "./IMeetingTypeModel";

export interface IMeetingTypesResponseModel {
    message: string;
    data: IMeetingTypeModel[];
}