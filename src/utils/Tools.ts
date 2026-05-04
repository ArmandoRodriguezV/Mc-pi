export const snapToStep = (value: number, step: number) => {
    return Math.round(value / step) * step;
};

export function downloadCanvas(canvas: HTMLCanvasElement, filename = 'imagen.png') {
    canvas.toBlob((blob) => {
        if (!blob) return;

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.download = filename;
        link.href = url;
        link.click();

        URL.revokeObjectURL(url);
    }, 'image/png');
}