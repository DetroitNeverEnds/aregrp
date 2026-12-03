export const MONTHLY_RENT_FORECAST = 32_500;

export type MortgageInput = {
    /** Стоимость офиса, ₽ */
    price: number;
    /** Первоначальный взнос, % от стоимости */
    downPaymentPercent: number;
    /** Срок кредита, лет */
    years: number;
    /** Ставка, % годовых */
    ratePercent: number;
};

export type MortgageResult = {
    downPayment: number;
    loan: number;
    monthlyPayment: number;
    overpayment: number;
    /** Какую долю платежа покрывает аренда, %; null при нулевом платеже */
    rentCoveragePercent: number | null;
    /** Сколько доплачивать сверх аренды в месяц, ₽ */
    monthlySurcharge: number;
};

export const calcMortgage = (
    { price, downPaymentPercent, years, ratePercent }: MortgageInput,
    rent = MONTHLY_RENT_FORECAST,
): MortgageResult => {
    const downPayment = (price * downPaymentPercent) / 100;
    const loan = price - downPayment;
    const months = years * 12;
    const monthlyRate = ratePercent / 100 / 12;

    const monthlyPayment =
        monthlyRate === 0
            ? loan / months
            : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

    return {
        downPayment,
        loan,
        monthlyPayment,
        overpayment: monthlyPayment * months - loan,
        rentCoveragePercent: monthlyPayment > 0 ? (rent / monthlyPayment) * 100 : null,
        monthlySurcharge: Math.max(0, monthlyPayment - rent),
    };
};
