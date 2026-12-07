import { Button, type ButtonProps } from '@/components/ui/common/Button';
import styles from './PanoramaButton.module.scss';

export type PanoramaButtonProps = Omit<ButtonProps, 'variant' | 'icon' | 'onlyIcon'>;

/** Жёлтая кнопка 360-обзора: иконка, разделитель, подпись. */
export const PanoramaButton = ({
    children,
    size = 'md',
    width = 'max',
    ...props
}: PanoramaButtonProps) => (
    <Button
        {...(props as ButtonProps)}
        variant="yellow"
        size={size}
        width={width}
        icon="panorama-360"
        className={`${styles.panoramaButton} ${props.className ?? ''}`}
        title={typeof children === 'string' ? children : undefined}
    >
        <span className={styles.panoramaButton__divider} />
        {children}
    </Button>
);

export default PanoramaButton;
