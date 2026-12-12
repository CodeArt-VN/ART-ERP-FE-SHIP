import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { DeliveryReviewDetailPage } from './delivery-review-detail.page';

describe('DeliveryReviewDetailPage', () => {
	let component: DeliveryReviewDetailPage;
	let fixture: ComponentFixture<DeliveryReviewDetailPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [DeliveryReviewDetailPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(DeliveryReviewDetailPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
