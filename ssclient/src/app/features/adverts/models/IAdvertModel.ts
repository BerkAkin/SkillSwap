import { IAdvertDataModel } from "./IAdvertDataModel";

export interface IAdvertModel {
  from: number,
  to: number,
  total: number,
  current_page: number,
  last_page: number,
  data: IAdvertDataModel[],
}
