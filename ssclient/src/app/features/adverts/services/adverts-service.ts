import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { IAdvertResponse } from '../models/IAdvertResponse';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IAdvertModel } from '../models/IAdvertModel';
import { IAdvertFiltersModel } from '../models/IAdvertFiltersModel';
import { map, tap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})

export class AdvertsService {
    constructor(private httpClient: HttpClient) { }

    adverts = signal<IAdvertModel | null>(null);

    currentFilters: IAdvertFiltersModel = { category: "" };
    currentOrder: string = "DESC";

    getAdverts(filters: IAdvertFiltersModel = this.currentFilters, order: string = this.currentOrder, page: number = 1) {

        this.currentFilters = filters;
        this.currentOrder = order;

        return this.httpClient.get<IAdvertResponse>(API_ENDPOINTS.adverts.adverts, {
            params: {
                category_filter: filters.category,
                order: order,
                page: page,
            }
        })
            /* .pipe(
                map(resp => ({
                    ...resp,
                    data: {
                        ...resp.data,
                        data: resp.data.data.map(advert => ({
                            ...advert,
                            created_at: advert.created_at.split("T")[0].split("-").reverse().join("/")
                        }))
                    }
                })))  ANGULAR PIPE KULLANMAK DAHA İYİ*/
            .subscribe({
                next: response => this.adverts.set(response.data),
                error: error => console.log("Error on fetching adverts", error),
            });
    }

    prevPage() {
        const currentPage = this.adverts()?.current_page ?? 1;

        if (currentPage <= 1) return;

        this.getAdverts(
            this.currentFilters,
            this.currentOrder,
            currentPage - 1
        );
    }

    nextPage() {
        const current = this.adverts();

        if (!current || current.current_page >= current.last_page) return;

        this.getAdverts(
            this.currentFilters,
            this.currentOrder,
            current.current_page + 1
        );
    }

    createAdvert(id: string) {
        return this.httpClient.post<IAdvertResponse>(`${API_ENDPOINTS.adverts.adverts}`, { skill_id: id });
    }

    makeOffer(advertId: string, skillId: string) {
        return this.httpClient.post<{ message: string }>(`${API_ENDPOINTS.adverts.makeOffer(advertId)}`, { skill_id: skillId });
    }

    convertDate(data: any) {

    }
}
