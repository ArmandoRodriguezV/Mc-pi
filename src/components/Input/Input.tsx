import './Input.css';

interface InputI {
    label: string;
    type: "number" | "text";
    value?: number | string;
    step?: number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input(props: InputI) {
    return (
        <div className='Input'>
            <p>{props.label}</p>
            <input 
                value={props.value} 
                type={props.type}
                step={props.step} 
                onChange={props.onChange}/>
        </div>
    );
}