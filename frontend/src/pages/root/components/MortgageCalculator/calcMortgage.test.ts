import { describe, expect, it } from 'vitest';
import { calcMortgage } from './calcMortgage';

describe('calcMortgage', () => {
    it('считает аннуитет, переплату и покрытие арендой', () => {
        const r = calcMortgage(
            { price: 3_000_000, downPaymentPercent: 20, years: 14, ratePercent: 18 },
            30_000,
        );

        expect(r.downPayment).toBe(600_000);
        expect(r.loan).toBe(2_400_000);
        expect(Math.round(r.monthlyPayment)).toBe(39_215);
        expect(Math.round(r.overpayment)).toBe(4_188_088);
        expect(r.rentCoveragePercent).toBeCloseTo(76.5, 1);
        expect(Math.round(r.monthlySurcharge)).toBe(9_215);
    });

    it('при нулевой ставке делит сумму кредита на срок', () => {
        const r = calcMortgage({
            price: 1_200_000,
            downPaymentPercent: 50,
            years: 1,
            ratePercent: 0,
        });

        expect(r.monthlyPayment).toBe(50_000);
        expect(r.overpayment).toBe(0);
    });
});
