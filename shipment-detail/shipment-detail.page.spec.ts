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

	function create(rows: any[]) {
		const connect = jasmine.createSpy('connect').and.returnValue({
			toPromise: () => Promise.resolve(rows),
		});
		const component = TestBed.runInInjectionContext(
			() =>
				new ShipmentDetailPage(
					{ commonService: { connect }, apiPath: { postItem: {}, putItem: {} } } as any,
					{ read: () => new Promise(() => {}) } as any,
					{} as any,
					{} as any,
					{} as any,
					{ selectedBranch: 3, getStatus: () => Promise.resolve([]) } as any,
					{} as any,
					{ queryParams: of({}), snapshot: { paramMap: { get: () => '0' } } } as any,
					{} as any,
					{} as any,
					TestBed.inject(FormBuilder),
					{ detectChanges() {} } as any,
					{} as any
				)
		);
		return { component, connect };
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
});
