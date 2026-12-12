import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { DeliveryPage } from './delivery.page';

describe('DeliveryPage', () => {
	let component: DeliveryPage;
	let fixture: ComponentFixture<DeliveryPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [DeliveryPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(DeliveryPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
