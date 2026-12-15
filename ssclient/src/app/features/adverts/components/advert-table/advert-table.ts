import { Component, input } from '@angular/core';
import { OfferCard } from '../offer-card/offer-card';
import { IAdvertDataModel } from '../../models/IAdvertDataModel';

@Component({
  selector: 'app-advert-table',
  imports: [OfferCard],
  templateUrl: './advert-table.html',
  styleUrl: './advert-table.css',
})
export class AdvertTable {
  data = input<IAdvertDataModel[] | undefined>(undefined);
}
