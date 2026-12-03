import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';

import { ShipmentDetailPage } from './shipment-detail.page';
import { HistoryService } from 'src/app/services/custom/history.service';
describe('ShipmentDetailPage', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [FormBuilder, { provide: HistoryService, useValue: {} }],
		});
	});

	function create(rows: any[], storage: { get?: any; set?: jasmine.Spy } = {}) {
		const connect = jasmine.createSpy('connect').and.returnValue({
			toPromise: () => Promise.resolve(rows),
		});
		const setStorage = storage.set || jasmine.createSpy('setStorage');
		const getStorage = jasmine.createSpy('getStorage').and.returnValue(Promise.resolve(storage.get ?? null));
		const env = {
			selectedBranch: 3,
			getStatus: () => Promise.resolve([]),
			getStorage,
			setStorage,
			showMessage() {},
		};
		const component = TestBed.runInInjectionContext(
			() =>
				new ShipmentDetailPage(
					{ commonService: { connect }, apiPath: { postItem: {}, putItem: {} } } as any,
					{ read: () => new Promise(() => {}) } as any,
					{} as any,
					{} as any,
					{} as any,
					env as any,
					{} as any,
					{ queryParams: of({}), snapshot: { paramMap: { get: () => '0' } } } as any,
					{} as any,
					{} as any,
					TestBed.inject(FormBuilder),
					{ detectChanges() {} } as any,
					{} as any
				)
		);
		return { component, connect, env };
	}

	it('opens a new shipment when Orders is missing', () => {
		const { component } = create([]);
		component.item = { Id: 0, IsDisabled: false };

		expect(() => component.loadedData(null)).not.toThrow();
		expect(component.item.CoordinateList).toEqual([]);
	});

	it('keeps warehouse on the form for the storer warehouse control', () => {
		const { component } = create([]);
		const warehouse = component.formGroup.get('IDWarehouse');

		expect(warehouse).toBeTruthy();
		warehouse.setValue('');
		expect(warehouse.valid).toBeFalse();
		warehouse.setValue(104);
		expect(warehouse.valid).toBeTrue();
	});

	it('selects the remembered warehouse on a new shipment', async () => {
		const { component } = create([], { get: 104 });
		component.item = { Id: 0, IsDisabled: false };

		await component.applyRememberedWarehouse();

		expect(component.formGroup.get('IDWarehouse').value).toBe(104);
	});

	it('stores the warehouse chosen while creating a shipment', () => {
		const { component, env } = create([]);
		component.item = { Id: 0, IsDisabled: false };
		component.formGroup.get('IDWarehouse').setValue(104);
		spyOn(component, 'saveChange');

		component.rememberWarehouse();

		expect(env.setStorage).toHaveBeenCalledWith('SHIP_Shipment_IDWarehouse', 104, { enable: true, timeToLive: 365 * 24 * 60 });
	});

	it('does not replace the warehouse of an existing shipment', async () => {
		const { component, env } = create([], { get: 104 });
		component.item = { Id: 54578, IsDisabled: false };
		component.formGroup.get('IDWarehouse').setValue(90);

		await component.applyRememberedWarehouse();
		component.rememberWarehouse();

		expect(component.formGroup.get('IDWarehouse').value).toBe(90);
		expect(env.setStorage).not.toHaveBeenCalled();
	});
});
