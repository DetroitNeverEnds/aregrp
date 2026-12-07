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

    it('рассрочка ARE 0%: делит остаток на число месяцев', () => {
        // 3 000 000 ₽, взнос 50%, 6 месяцев → 1 500 000 ₽ взнос и 250 000 ₽ в месяц
        const r = calcMortgage({
            price: 3_000_000,
            downPaymentPercent: 50,
            years: 6 / 12,
            ratePercent: 0,
        });

        expect(r.downPayment).toBe(1_500_000);
        expect(r.monthlyPayment).toBe(250_000);
        expect(r.overpayment).toBe(0);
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
