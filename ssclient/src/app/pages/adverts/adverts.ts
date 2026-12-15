import { Component, OnInit } from '@angular/core';
import { AdvertCard } from '../../features/adverts/components/advert-card/advert-card';
import { AdvertTable } from '../../features/adverts/components/advert-table/advert-table';
import { AdvertsService } from '../../features/adverts/services/adverts-service';
import { TopInfo } from '../../features/infos/components/top-info/top-info';
import { AdvertCreator } from '../../features/adverts/components/advert-creator/advert-creator';
import { SkillService } from '../../features/skills/services/skill-service';
import { FormsModule } from '@angular/forms';
import { ClickableComponent } from '../../features/general/components/clickable-component/clickable-component';

@Component({
  selector: 'app-adverts',
  imports: [AdvertCard, AdvertTable, TopInfo, AdvertCreator, FormsModule, ClickableComponent],
  templateUrl: './adverts.html',
  styleUrl: './adverts.css',
})
export class Adverts implements OnInit {
  constructor(public advertsService: AdvertsService, public skillService: SkillService) { }

  selectedFilter: string = "";
  selectedOrder: string = "DESC";

  onOrderChange() {
    this.reCollectAdverts();
  }

  onFilterChange() {
    this.reCollectAdverts();
  }

  reCollectAdverts() {
    this.advertsService.getAdverts({ category: this.selectedFilter }, this.selectedOrder);
  }

  onPageChange(param?: 'prev') {
    if (param) {
      this.advertsService.prevPage();
      return;
    }
    this.advertsService.nextPage();
  }

  ngOnInit() {
    this.advertsService.getAdverts();
  }

}