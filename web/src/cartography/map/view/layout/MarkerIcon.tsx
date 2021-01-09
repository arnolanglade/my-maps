import React from "react";
import {iconSet} from "../../map-service";
import icons from "./marker.svg";

const MarkerIcon: React.FC<{
    icon: string,
    color?: string,
    size?: number,
    className?: string,
    onClick?: () => void,
}> = ({icon, color, size = 20, className, onClick}) => {
    if (!iconSet.includes(icon)) {
        return null;
    }

    return (
        <svg
            data-testid="icon"
            className={className}
            style={{
                fill: color,
                width: size,
                height: size,
                stroke: 'none',
            }}
            onClick={onClick}
        >
            <use xlinkHref={`${icons}#${icon}-15`}/>
        </svg>
    );
};

export default MarkerIcon;