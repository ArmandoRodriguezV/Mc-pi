export class CanvasClass {
    private canvas: HTMLCanvasElement;
    private g: CanvasRenderingContext2D;
    private blockSize: number = 10;

    private radius: number = 5;
    private radWidth: number = 1;
    private radHeight: number = 1;

    private totalBlocks = 1;
    private showFill = true;
    private showAxes = true;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.g = this.canvas.getContext('2d')!;

        this.resize();
        this.draw();

        window.addEventListener('resize', this.handleResize);
    }

    public getTotalBlocks() { return this.totalBlocks };

    public setRadius(rad: number) {
        this.radius = rad;
        this.draw();
    }

    public setShowFill(state: boolean) {
        this.showFill = state;
        this.draw();
    }

    public setBlockSize(val: number) {
        this.blockSize = val;
        this.draw();
    }

    public setShowAxis(state: boolean) {
        this.showAxes = state;
        this.draw();
    }

    public setRadHeight(rad: number) {
        this.radHeight = rad;
        this.draw();
    }

    public setRadWidth(rad: number) {
        this.radWidth = rad;
        this.draw();
    }

    private handleResize = () => {
        this.resize();
        this.draw();
    };

    private resize() {
        const rect = this.canvas.getBoundingClientRect();

        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }

    private isInside(dx: number, dy: number): boolean {
        return (
            Math.pow(this.radWidth * dx, 2) +
            Math.pow(this.radHeight * dy, 2)
            < this.radius * this.radius
        );
    }

    private draw() {
        const w = this.canvas.width;
        const h = this.canvas.height;

        this.g.clearRect(0, 0, w, h);

        const maxX = this.radius / this.radWidth;
        const maxY = this.radius / this.radHeight;

        const neededW = maxX * 2 * this.blockSize;
        const neededH = maxY * 2 * this.blockSize;

        const scale = Math.min(
            w / neededW,
            h / neededH,
            1
        );

        this.g.save();

        this.g.translate(w / 2, h / 2);
        this.g.scale(scale, scale);
        this.g.translate(
            -(maxX * this.blockSize),
            -(maxY * this.blockSize)
        );

        const cols = Math.ceil(maxX * 2);
        const rows = Math.ceil(maxY * 2);

        const centerX = cols / 2;
        const centerY = rows / 2;

        // Borderlet 
        let borderBlocks = 0;
        let fillBlocks = 0;
        for (let x = 0; x < cols; x++) {
            for (let y = 0; y < rows; y++) {

                const dx = x - centerX;
                const dy = y - centerY;

                if (this.isInside(dx, dy)) {

                    fillBlocks += 1;

                    const neighbors = [
                        [1, 0], [-1, 0],
                        [0, 1], [0, -1],
                        [1, 1], [-1, -1],
                        [1, -1], [-1, 1],
                    ];

                    let isBorder = false;

                    for (const [nx, ny] of neighbors) {
                        if (!this.isInside(dx + nx, dy + ny)) {
                            isBorder = true;
                            break;
                        }
                    }

                    if (isBorder) {
                        borderBlocks += 1;
                        this.drawBlock(x * this.blockSize, y * this.blockSize);
                    } else if (this.showFill) {
                        this.fillBlock(x * this.blockSize, y * this.blockSize);
                    }
                }
            }

            // Axes
            if (this.showAxes) this.axes(centerX, centerY);
            this.totalBlocks = this.showFill ? fillBlocks : borderBlocks;
        }

        this.g.restore();
    }

    private axes(centerX: number, centerY: number) {
        const offsets = this.radius % 1 !== 0
            ? [
                [-0.5, -0.5],
                [-0.5, 0.5],
                [0.5, -0.5],
                [0.5, 0.5],
            ]
            : [[0, 0]];

        for (const [ox, oy] of offsets) {
            this.drawAxisLines(
                Math.round(centerX + ox),
                Math.round(centerY + oy)
            );
        }
    }

    private snap(value: number) {
        return Math.round(value);
    }

    private drawAxisLines(centerX: number, centerY: number) {
        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const neighbors = [
            [1, 0], [-1, 0],
            [0, 1], [0, -1],
        ];

        for (const [dxDir, dyDir] of directions) {
            let step = 0;

            while (true) {
                const dx = dxDir * step;
                const dy = dyDir * step;

                if (!this.isInside(dx, dy)) break;

                let isBorder = false;

                for (const [nx, ny] of neighbors) {
                    if (!this.isInside(dx + nx, dy + ny)) {
                        isBorder = true;
                        break;
                    }
                }

                if (!isBorder) {
                    const x = (centerX + dx) * this.blockSize;
                    const y = (centerY + dy) * this.blockSize;
                    this.drawAxes(x, y);
                }

                step++;
            }
        }
    }

    private fillBlock(x: number, y: number) {
        this.g.fillStyle = "#6cff4b";
        this.g.fillRect(x, y, this.blockSize, this.blockSize);

        this.g.strokeStyle = "#1a8f00";
        this.g.lineWidth = 1;
        this.g.strokeRect(
            x + 1,
            y + 1,
            this.blockSize - 2,
            this.blockSize - 2
        );
    }

    private drawBlock(x: number, y: number) {
        this.g.fillStyle = "#ff9c4b";
        this.g.fillRect(x, y, this.blockSize, this.blockSize);

        this.g.strokeStyle = "#8f0000";
        this.g.lineWidth = 1;
        this.g.strokeRect(
            x + 1,
            y + 1,
            this.blockSize - 2,
            this.blockSize - 2
        );
    }

    private drawAxes(x: number, y: number) {
        x = this.snap(x);
        y = this.snap(y);

        this.g.fillStyle = "#b44bff";
        this.g.fillRect(x, y, this.blockSize, this.blockSize);

        this.g.strokeStyle = "#8f0081";
        this.g.lineWidth = 1;
        this.g.strokeRect(
            x + 1,
            y + 1,
            this.blockSize - 2,
            this.blockSize - 2
        );
    }
}