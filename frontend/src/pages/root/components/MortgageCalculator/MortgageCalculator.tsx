import React, { useState } from 'react';
import { Flex } from '@/components/ui/common/Flex';
import Text from '@/components/ui/common/Text';
import { Divider } from '@/components/ui/common/Divider';
import Container from '@/components/ui/layout/Container';
import breakpointStyles from '@/styles/breakpoint-utilities.module.scss';
import { formatRubles } from '@/pages/building/components/formatRubles';
import { calcMortgage, MONTHLY_RENT_FORECAST } from './calcMortgage';

import styles from './MortgageCalculator.module.scss';

const yearsPlural = new Intl.PluralRules('ru-RU');
const YEAR_FORMS: Record<string, string> = { one: 'год', few: 'года', many: 'лет', other: 'лет' };

type SliderRowProps = {
    label: string;
    value: number;
    displayValue: string;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
};

const SliderRow = ({ label, value, displayValue, min, max, step, onChange }: SliderRowProps) => (
    <Flex gap={8} fullWidth align="start">
        <Flex direction="row" justify="between" align="baseline" fullWidth gap={16}>
            <Text variant="16-reg" color="gray-70">
                {label}
            </Text>
            <Text variant="20-med" color="primary-900">
                {displayValue}
            </Text>
        </Flex>
        <input
            type="range"
            className={styles.slider}
            aria-label={label}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={event => onChange(Number(event.target.value))}
            style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
        />
    </Flex>
);

const ResultRow = ({ label, value }: { label: string; value: string }) => (
    <Flex direction="row" justify="between" align="baseline" fullWidth gap={16}>
        <Text variant="16-reg" color="gray-70">
            {label}
        </Text>
        <Text variant="16-med" color="primary-900">
            {value}
        </Text>
    </Flex>
);

export const MortgageCalculator = () => {
    const [price, setPrice] = useState(3_000_000);
    const [downPaymentPercent, setDownPaymentPercent] = useState(20);
    const [years, setYears] = useState(14);
    const [ratePercent, setRatePercent] = useState(18);

    const result = calcMortgage({ price, downPaymentPercent, years, ratePercent });

    return (
        <Container gap="secondary" className={styles.section}>
            <Flex align="start" gap={12} fullWidth>
                <Text variant="18-reg" color="gray-50" className={breakpointStyles.desktopOnly}>
                    Ипотека
                </Text>
                <Text variant="14-reg" color="gray-50" className={breakpointStyles.mobileOnly}>
                    Ипотека
                </Text>
                <Text variant="h2" color="primary-900">
                    Калькулятор покупки офиса
                </Text>
            </Flex>

            <Flex className={styles.calculator} fullWidth>
                <div className={styles.grid}>
                    <Flex
                        gap={20}
                        fullWidth
                        align="start"
                        justify="between"
                        className={styles.controls}
                    >
                        <SliderRow
                            label="Стоимость офиса"
                            value={price}
                            displayValue={formatRubles(price)}
                            min={1_000_000}
                            max={50_000_000}
                            step={100_000}
                            onChange={setPrice}
                        />
                        <SliderRow
                            label="Первоначальный взнос"
                            value={downPaymentPercent}
                            displayValue={`${downPaymentPercent}%`}
                            min={0}
                            max={90}
                            step={1}
                            onChange={setDownPaymentPercent}
                        />
                        <SliderRow
                            label="Срок кредита"
                            value={years}
                            displayValue={`${years} ${YEAR_FORMS[yearsPlural.select(years)]}`}
                            min={1}
                            max={30}
                            step={1}
                            onChange={setYears}
                        />
                        <SliderRow
                            label="Ставка (пример, % годовых)"
                            value={ratePercent}
                            displayValue={`${ratePercent.toLocaleString('ru-RU')}%`}
                            min={1}
                            max={30}
                            step={0.1}
                            onChange={setRatePercent}
                        />
                    </Flex>

                    <Flex className={styles.result} gap={12} fullWidth align="start">
                        <Text variant="16-reg" color="gray-70">
                            Предварительный ежемесячный платёж
                        </Text>
                        <Text className={styles.payment} color="primary-900">
                            {formatRubles(Math.round(result.monthlyPayment))}
                        </Text>

                        <Flex gap={8} fullWidth align="start">
                            <ResultRow
                                label="Первоначальный взнос"
                                value={formatRubles(Math.round(result.downPayment))}
                            />
                            <ResultRow
                                label="Сумма кредита"
                                value={formatRubles(Math.round(result.loan))}
                            />
                            <ResultRow
                                label="Переплата по процентам"
                                value={formatRubles(Math.round(result.overpayment))}
                            />
                        </Flex>

                        <Divider />

                        <Text variant="18-med" color="primary-900">
                            Сравнение с доходом от аренды
                        </Text>
                        <Flex gap={8} fullWidth align="start">
                            <ResultRow
                                label="Аренда в месяц (прогноз)"
                                value={formatRubles(MONTHLY_RENT_FORECAST)}
                            />
                            <ResultRow
                                label="Аренда покрывает платёж"
                                value={
                                    result.rentCoveragePercent === null
                                        ? '—'
                                        : `${result.rentCoveragePercent.toFixed(1)}%`
                                }
                            />
                            <ResultRow
                                label="Доплата в месяц"
                                value={formatRubles(Math.round(result.monthlySurcharge))}
                            />
                        </Flex>

                        <Text variant="12-reg" color="gray-50">
                            Расчёт предварительный и не является публичной офертой.
                        </Text>
                    </Flex>
                </div>
            </Flex>
        </Container>
    );
};
