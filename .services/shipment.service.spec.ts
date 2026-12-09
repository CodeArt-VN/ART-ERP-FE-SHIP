import { SHIP_ShipmentService } from './shipment.service';

describe('SHIP_ShipmentService', () => {
	it('autoCreateShipment uses AutoCreateShipment action', async () => {
		const svc = Object.create(SHIP_ShipmentService.prototype) as SHIP_ShipmentService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve({}));
		await svc.autoCreateShipment({ Ids: [1] });
		expect(svc.runAction).toHaveBeenCalledWith('PUT', 'AutoCreateShipment', { Ids: [1] });
	});

	it('mapData uses MapData action', async () => {
		const svc = Object.create(SHIP_ShipmentService.prototype) as SHIP_ShipmentService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));
		await svc.mapData({ Take: 5 });
		expect(svc.runAction).toHaveBeenCalledWith('GET', 'MapData', { Take: 5 });
	});
});