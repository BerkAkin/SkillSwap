import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IUserAdvertResponseModel } from '../models/IUserAdvertsResponseModel';
import { UserAdvertStateService } from '../states/user-advert-state-service';

@Injectable({ providedIn: 'root' })

export class UserAdvertService {
    constructor(
        private httpClient: HttpClient,
        public userAdvertStateService: UserAdvertStateService,
    ) { }

    public loadAdverts(page: number = 1) {
        this.httpClient.get<IUserAdvertResponseModel>(`${API_ENDPOINTS.me.adverts}?page=${page}`)
            .subscribe({
                next: response => { this.userAdvertStateService.userAdvertsResponse.set(response), console.log("Adverts :", response) },
                error: err => console.log(err)
            });
    }

    public nextPage() {
        const response = this.userAdvertStateService.userAdvertsResponse();
        if (!response) return;

        const currentPage = response.data.current_page;
        const lastPage = response.data.last_page;

        if (currentPage < lastPage) {
            this.loadAdverts(currentPage + 1);
        }
    }

    public previousPage() {
        const response = this.userAdvertStateService.userAdvertsResponse();
        if (!response) return;

        const currentPage = response.data.current_page;

        if (currentPage > 1) {
            this.loadAdverts(currentPage - 1);
        }
    }

}
