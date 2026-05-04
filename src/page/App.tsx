import './App.css';
import { CanvasClass } from '../utils/CanvasClass';
import { useEffect, useRef, useState } from 'react';
import Range from '../components/Range/Range';
import Input from '../components/Input/Input';
import { downloadCanvas, snapToStep } from '../utils/Tools';
import { FaDownload } from "react-icons/fa6";

export default function App() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [size, setSize] = useState<number>(10);
    const [radWVal, setRadWVal] = useState<number>(1);
    const [radHVal, setRadHVal] = useState<number>(1);
    const [canv, setCanv] = useState<CanvasClass>();
    const [showFill, setShowFill] = useState<boolean>(false);
    const [showAxis, setShowAxis] = useState<boolean>(false);
    const [blockSize, setBlockSize] = useState<number>(40);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const canvC = new CanvasClass(canvas);
        canvC.setRadius(size);
        canvC.setBlockSize(blockSize);
        setCanv(canvC);
    }, []);

    const radW = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = Number(e.target.value);
        if (val <= 0) return;
        setRadWVal(val);
        canv?.setRadWidth(val);
    }

    const radH = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = Number(e.target.value);
        if (val <= 0) return;
        setRadHVal(val);
        canv?.setRadHeight(val);
    }

    const hRad = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = Number(e.target.value);
        if (val <= 0) return;

        val = snapToStep(val, 0.5);

        setSize(val);
        canv?.setRadius(val);
    }

    const showFillHand = () => {
        setShowFill(!showFill);
        canv?.setShowFill(showFill);
    }

    const showAxesHand = () => {
        setShowAxis(!showAxis);
        canv?.setShowAxis(showAxis);
    }

    const blockSizeHand = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = Number(e.target.value);
        if (val <= 10) return;

        setBlockSize(val);
        canv?.setBlockSize(val)
    }

    const downloadCanv = () => {
        if (!canvasRef.current) return;
        downloadCanvas(canvasRef.current, 'image.png');
    }

    return (
        <div className='App page'>
            <canvas ref={canvasRef} className='borderStyle' />
            <div className='Params borderStyle'>
                <Input step={0.5} label='Radius' type='number' value={size} onChange={hRad} />
                <p>{`Real radius: ${Math.floor(size)}`}</p>
                <Range step={1 / (size * size)} min={1} max={10} onChange={radW} value={radWVal} mode='percent' label='Width' />
                <Range step={1 / (size * size)} min={1} max={10} onChange={radH} value={radHVal} mode='percent' label='Height' />
                <button onClick={showFillHand}>{showFill ? "Show fill" : "Hide fill"}</button>
                <button onClick={showAxesHand}>{showAxis ? "Show axis" : "Hide axis"}</button>
                <Range step={1} min={10} max={40} onChange={blockSizeHand} value={blockSize} label='Block size' />
                <p>{`Total blocks: ${canv?.getTotalBlocks()}`}</p>
                <div style={{ height: "22px" }} />
                <div className='Container'>
                    <p>Download image</p>
                    <button onClick={downloadCanv} className='Download'><FaDownload /></button>
                </div>
            </div>
        </div>
    );
}