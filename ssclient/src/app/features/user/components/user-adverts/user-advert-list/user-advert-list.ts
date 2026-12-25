import { Component, OnDestroy, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { UserAdvertStateService } from '../../../states/user-advert-state-service';
import { UserAdvertService } from '../../../services/user-advert-service';
import { AdvertOffersWorkflowService } from '../../../services/advert-offers-workflow-service';
import { InfoPillComponent } from '../../../../general/components/info-pill-component/info-pill-component';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { ToastAbstractComponent } from '../../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-user-advert-list',
  imports: [InfoPillComponent, DatePipe, ClickableComponent],
  templateUrl: './user-advert-list.html',
  styleUrl: './user-advert-list.css',
})
export class UserAdvertList extends ToastAbstractComponent implements OnInit, OnDestroy {
  constructor(
    public userAdvertStateService: UserAdvertStateService,
    public userAdvertService: UserAdvertService,
    public advertOffersWFService: AdvertOffersWorkflowService,
  ) { super() }

  ngOnInit(): void {
    this.userAdvertService.loadAdverts()
      .subscribe({
        next: response => this.userAdvertStateService.userAdvertsResponse.set(response),
        error: err => console.log(err)
      });
  }

  ngOnDestroy(): void {
    this.userAdvertStateService.selectedAdvertDetails.set(null);
  }

  onPageChange(param?: 'next') {
    let query;
    let currentPage = this.userAdvertStateService.userAdvertsResponse()?.data.current_page ?? 1;
    let lastPage = this.userAdvertStateService.userAdvertsResponse()?.data.last_page ?? 1;

    if (param) {
      if (currentPage < lastPage)
        query = this.userAdvertService.loadAdverts(currentPage + 1);
    }
    else {
      if (currentPage > 1)
        query = this.userAdvertService.loadAdverts(currentPage - 1);
    }

    return query?.subscribe({
      next: resp => this.userAdvertStateService.userAdvertsResponse.set(resp),
      error: err => console.log(err)
    })
  }

  onDeleteAdvert(id: string) {
    this.userAdvertService.deleteAdvert(id)
      .subscribe({
        next: response => this.showSuccess('Advert Removed Succesfully'),
        error: err => this.showFail(err.error.message)
      });
  }


}
