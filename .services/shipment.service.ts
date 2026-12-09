import { Injectable } from '@angular/core';
import { SHIP_ShipmentProvider } from 'src/app/services/static/services.service';

const shipmentSaveApiPath = () => ({
	postItem: { method: 'POST', url: () => 'SHIP/Shipment/Add' },
	putItem: { method: 'PUT', url: (id: number) => 'SHIP/Shipment/Update/' + id },
});

const saleOrderSaveApiPath = () => ({
	postItem: { method: 'POST', url: () => 'SALE/Order/Add' },
	putItem: { method: 'PUT', url: (id: number) => 'SALE/Order/Update/' + id },
});

@Injectable({ providedIn: 'root' })
export class SHIP_ShipmentService extends SHIP_ShipmentProvider {
	private useShipmentList = false;

	/** List screen uses SHIP/Shipment/List instead of default GenCode list. */
	enableShipmentListRead() {
		this.useShipmentList = true;
	}

	reopenOrder(item: any) {
		return this.runAction('POST', 'ReopenOrder/', item);
	}

	shipmentReview(query?: any) {
		return this.runAction('GET', 'ShipmentReview', query);
	}

	pickingList2(query?: any) {
		return this.runAction('GET', 'PickingList2', query);
	}

	exportPickingListByShipments(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'SHIP/Shipment/ExportPickingListByShipments/',
				},
			},
			query
		);
	}

	confirmInboundReturn(ids: string | number, query?: any) {
		return this.runAction('POST', 'ConfirmInboundReturn/' + ids, query);
	}

	deliveryShipment(query?: any) {
		return this.runAction('GET', 'DeliveryShipment', query);
	}

	deliveryAnOrder(item: any) {
		return this.runAction('PUT', 'DeliveryAnOrder', item);
	}

	deliveryCollectedDebt(item: any) {
		return this.runAction('PUT', 'DeliveryCollectedDebt', item);
	}

	shipmentFinished(id: string | number, data?: any) {
		return this.runAction('PUT', 'ShipmentFinished/' + id, data);
	}

	deliveryUpdatePosition(data: any) {
		return this.runAction('PUT', 'DeliveryUpdatePosition', data);
	}

	exportAvailableOrdersForShipment(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'SHIP/Shipment/ExportAvailableOrdersForShipment/',
				},
			},
			query
		);
	}

	quickAddSO(body: any) {
		return this.runAction('PUT', 'QuickAddSO/', body);
	}

	dailyReport(query?: any) {
		return this.commonService.connect('GET', 'RPT/SHIP/DailyReport', query).toPromise();
	}

	autoCreateShipment(dto: any) {
		return this.runAction('PUT', 'AutoCreateShipment', dto);
	}

	vrpCalc(dto: any) {
		return this.runAction('POST', 'VRPCalc', dto);
	}

	createShipmentFromVRPCalc(dto: any) {
		return this.runAction('POST', 'CreateShipmentFromVRPCalc', dto);
	}

	mapData(query?: any) {
		return this.runAction('GET', 'MapData', query);
	}

	/** Alias used by delivery-review */
	shipDailyReport(query?: any) {
		return this.dailyReport(query);
	}

	save(item: any, isForceCreate = false) {
		return this.commonService.save(item, shipmentSaveApiPath(), isForceCreate);
	}

	delete(items: any) {
		const apiPath = {
			...this.apiPath,
			delItem: {
				method: 'DELETE',
				url: (id: number) => 'SHIP/Shipment/Delete/' + id,
			},
		};
		return this.commonService.delete(items, apiPath);
	}

	saveSaleOrder(item: any, isForceCreate = false) {
		return this.commonService.save(item, saleOrderSaveApiPath(), isForceCreate);
	}

	updateSaleOrder(item: any, isForceCreate = false) {
		return this.saveSaleOrder(item, isForceCreate);
	}

	importManualShipment(file: File, idBranch: number) {
		const apiPath = {
			postImport: {
				method: 'UPLOAD',
				url: () => 'SHIP/Shipment/importManualShipment?IDBranch=' + idBranch,
			},
		};
		return this.commonService.import(apiPath, file);
	}

	readShipmentList(query: any = null, forceReload = false) {
		this.enableShipmentListRead();
		return this.read(query, forceReload);
	}

	readServer(query: any = null) {
		if (!this.useShipmentList) {
			return super.readServer(query);
		}
		const that = this;
		return new Promise(function (resolve, reject) {
			that.commonService
				.connect('GET', 'SHIP/Shipment/List', query)
				.toPromise()
				.then((data: any) => {
					const result = { count: data.length, data: data };
					if (that.allowCache && that.cacheConfig?.enable) {
						that.cacheConfig.query = query;
						that.commonService.env.setStorage('SHIP/Shipment/List', data, that.cacheConfig, that.serviceName);
					}
					resolve(result);
				})
				.catch((err) => {
					that.commonService.checkError(err);
					reject(err);
				});
		});
	}
}
