import './Range.css';
import { useState } from 'react';

interface RangeI {
    min: number;
    max: number;
    label?: string;
    step?: number;
    value?: number;
    mode?: "percent" | "value"
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Range(props: RangeI) {
    const [val, setVal] = useState(props.value ?? props.min);

    const hand = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = Number(e.target.value);
        setVal(newVal);
        props.onChange(e);
    }

    const percent = ((val - props.min) / (props.max - props.min)) * 100;
    const isPercent = props.mode === "percent";

    return (
        <div className='Range'>
            { props.label && <p>{props.label}</p> }
            <input 
                type="range" 
                min={props.min} 
                max={props.max}
                step={props.step}
                value={val}
                onChange={hand}
                style={{ "--progress": `${percent}%` } as React.CSSProperties}
            />
            <span>{
                isPercent ? 
                `${Math.trunc((val / props.max) * 100)}%`
                :
                val.toFixed(3)
            }</span>
        </div>
    );
}