import {useEffect, useRef, useState} from "react";
import {Canvas as FabricCanvas, Circle, FabricImage, Line, Rect, Textbox, Triangle} from "fabric";
import {Button} from "@/components/ui/button";
import {Separator} from "@/components/ui/separator";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Slider} from "@/components/ui/slider";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {
    ArrowLeft,
    Circle as CircleIcon,
    Copy,
    Download,
    Image,
    Minus,
    Square,
    Star,
    Trash2,
    Triangle as TriangleIcon,
    Type
} from "lucide-react";

interface PosterEditorProps {
    onBack: () => void;
    initialTemplate?: {
        id: string;
        elements: Array<{
            type: 'text' | 'rect' | 'circle';
            props: any;
        }>;
    };
}

const PosterEditor = ({onBack, initialTemplate}: PosterEditorProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
    const [selectedObject, setSelectedObject] = useState<any>(null);
    const [canvasBackgroundColor, setCanvasBackgroundColor] = useState("#ffffff");
    const [properties, setProperties] = useState({
        fill: "#000000",
        fontSize: 20,
        fontWeight: "normal",
        fontFamily: "Arial",
        text: "Sample Text",
        stroke: "#000000",
        strokeWidth: 0,
        borderRadius: 0,
        shadow: false
    });

    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = new FabricCanvas(canvasRef.current, {
            width: 800,
            height: 600,
            backgroundColor: canvasBackgroundColor,
        });

        // Handle object selection
        canvas.on('selection:created', (e) => {
            const obj = e.selected?.[0];
            if (obj) {
                setSelectedObject(obj);
                updateProperties(obj);
            }
        });

        canvas.on('selection:updated', (e) => {
            const obj = e.selected?.[0];
            if (obj) {
                setSelectedObject(obj);
                updateProperties(obj);
            }
        });

        canvas.on('selection:cleared', () => {
            setSelectedObject(null);
        });

        setFabricCanvas(canvas);

        // Load initial template if provided
        if (initialTemplate) {
            loadTemplate(canvas, initialTemplate);
        }

        return () => {
            canvas.dispose();
        };
    }, [initialTemplate]);

    // Update canvas background when color changes
    useEffect(() => {
        if (fabricCanvas) {
            fabricCanvas.backgroundColor = canvasBackgroundColor;
            fabricCanvas.renderAll();
        }
    }, [canvasBackgroundColor, fabricCanvas]);

    const loadTemplate = (canvas: FabricCanvas, template: any) => {
        template.elements.forEach((element: any) => {
            if (element.type === 'text') {
                const text = new Textbox(element.props.text, element.props);
                canvas.add(text);
            } else if (element.type === 'rect') {
                const rect = new Rect(element.props);
                canvas.add(rect);
            } else if (element.type === 'circle') {
                const circle = new Circle(element.props);
                canvas.add(circle);
            }
        });
        canvas.renderAll();
    };

    const updateProperties = (obj: any) => {
        const newProperties: any = {};

        if (obj.fill) newProperties.fill = obj.fill;
        if (obj.fontSize) newProperties.fontSize = obj.fontSize;
        if (obj.fontWeight) newProperties.fontWeight = obj.fontWeight;
        if (obj.fontFamily) newProperties.fontFamily = obj.fontFamily;
        if (obj.text) newProperties.text = obj.text;
        if (obj.stroke) newProperties.stroke = obj.stroke;
        if (obj.strokeWidth !== undefined) newProperties.strokeWidth = obj.strokeWidth;
        if (obj.rx !== undefined) newProperties.borderRadius = obj.rx;

        setProperties(prev => ({...prev, ...newProperties}));
    };

    const updateCanvasBackground = (color: string) => {
        setCanvasBackgroundColor(color);
        if (fabricCanvas) {
            fabricCanvas.backgroundColor = color;
            fabricCanvas.renderAll();
        }
    };

    const addText = () => {
        if (!fabricCanvas) return;

        const text = new Textbox("Click to edit text", {
            left: 100,
            top: 100,
            fill: "#000000",
            fontSize: 20,
            fontFamily: "Arial",
            width: 200,
        });

        fabricCanvas.add(text);
        fabricCanvas.setActiveObject(text);
    };

    const addRectangle = () => {
        if (!fabricCanvas) return;

        const rect = new Rect({
            left: 100,
            top: 100,
            fill: "#6366f1",
            width: 100,
            height: 100,
            rx: 8,
            ry: 8,
        });

        fabricCanvas.add(rect);
        fabricCanvas.setActiveObject(rect);
    };

    const addCircle = () => {
        if (!fabricCanvas) return;

        const circle = new Circle({
            left: 100,
            top: 100,
            fill: "#ec4899",
            radius: 50,
        });

        fabricCanvas.add(circle);
        fabricCanvas.setActiveObject(circle);
    };

    const addImage = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';

        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file || !fabricCanvas) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const imgSrc = event.target?.result as string;
                FabricImage.fromURL(imgSrc).then((img) => {
                    img.set({
                        left: 100,
                        top: 100,
                        scaleX: 0.5,
                        scaleY: 0.5,
                    });
                    fabricCanvas.add(img);
                    fabricCanvas.setActiveObject(img);
                });
            };
            reader.readAsDataURL(file);
        };

        input.click();
    };

    const addTriangle = () => {
        if (!fabricCanvas) return;

        const triangle = new Triangle({
            left: 100,
            top: 100,
            fill: "#10b981",
            width: 100,
            height: 100,
        });

        fabricCanvas.add(triangle);
        fabricCanvas.setActiveObject(triangle);
    };

    const addLine = () => {
        if (!fabricCanvas) return;

        const line = new Line([50, 100, 200, 100], {
            left: 100,
            top: 100,
            stroke: "#000000",
            strokeWidth: 3,
        });

        fabricCanvas.add(line);
        fabricCanvas.setActiveObject(line);
    };

    const addStar = () => {
        if (!fabricCanvas) return;

        // Create a simple star path
        const starPath = "M 50 0 L 61 35 L 98 35 L 68 57 L 79 91 L 50 70 L 21 91 L 32 57 L 2 35 L 39 35 Z";

        FabricImage.fromURL('data:image/svg+xml;base64,' + btoa(`
      <svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
        <path d="${starPath}" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
      </svg>
    `)).then((img) => {
            img.set({
                left: 100,
                top: 100,
                scaleX: 0.5,
                scaleY: 0.5,
            });
            fabricCanvas.add(img);
            fabricCanvas.setActiveObject(img);
        });
    };

    const deleteSelected = () => {
        if (!fabricCanvas || !selectedObject) return;

        fabricCanvas.remove(selectedObject);
        setSelectedObject(null);
    };

    const duplicateSelected = () => {
        if (!fabricCanvas || !selectedObject) return;

        selectedObject.clone().then((cloned: any) => {
            cloned.set({
                left: selectedObject.left + 20,
                top: selectedObject.top + 20,
            });
            fabricCanvas.add(cloned);
            fabricCanvas.setActiveObject(cloned);
        });
    };

    const downloadCanvas = () => {
        if (!fabricCanvas) return;

        const dataURL = fabricCanvas.toDataURL({
            format: 'png',
            quality: 1,
            multiplier: 2,
        });

        const link = document.createElement('a');
        link.download = 'poster-design.png';
        link.href = dataURL;
        link.click();
    };

    const updateObjectProperty = (property: string, value: any) => {
        if (!selectedObject || !fabricCanvas) return;

        selectedObject.set(property, value);
        fabricCanvas.renderAll();

        setProperties(prev => ({...prev, [property]: value}));
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <header className="border-b bg-card">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" className='cursor-pointer' onClick={onBack}>
                            <ArrowLeft className="w-4 h-4 mr-1"/>
                            Back
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        {selectedObject && (
                            <>
                                <Button variant="outline" size="sm" onClick={duplicateSelected}>
                                    <Copy className="w-4 h-4"/>
                                </Button>
                                <Button variant="outline" size="sm" onClick={deleteSelected}>
                                    <Trash2 className="w-4 h-4"/>
                                </Button>
                                <Separator orientation="vertical" className="h-6"/>
                            </>
                        )}
                        <Button onClick={downloadCanvas} className="bg-black">
                            <Download className="w-4 h-4 mr-2"/>
                            Download
                        </Button>
                    </div>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Left Sidebar - Elements */}
                <aside className="w-64 border-r bg-card">
                    <div className="p-4">
                        <h2 className="font-semibold text-[1.2rem] mb-4">Elements</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addText}
                            >
                                <Type className="size-5"/>
                                Add Text
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addRectangle}
                            >
                                <Square className="size-5"/>
                                Rectangle
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addCircle}
                            >
                                <CircleIcon className="size-5"/>
                                Circle
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addImage}
                            >
                                <Image className="size-5"/>
                                Upload Image
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addTriangle}
                            >
                                <TriangleIcon className="size-5"/>
                                Triangle
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addLine}
                            >
                                <Minus className="size-5"/>
                                Line
                            </Button>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:bg-blue-50 hover:border-blue-400 flex flex-col items-center justify-center py-10"
                                onClick={addStar}
                            >
                                <Star className="size-5"/>
                                Star
                            </Button>
                        </div>
                    </div>
                </aside>

                {/* Main Canvas Area */}
                <main className="flex-1 bg-gray-100 p-8 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-lg border">
                        <canvas ref={canvasRef} className="rounded-lg"/>
                    </div>
                </main>

                {/* Right Sidebar - Properties */}
                <aside className="w-80 border-l bg-card">
                    <div className="p-4">
                        <h2 className="font-semibold text-[1.2rem] mb-6">Properties</h2>

                        {selectedObject ? (
                            <div className="space-y-6">
                                {/* Color Property */}
                                <div className="space-y-2">
                                    <Label>Fill Color</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            type="color"
                                            value={properties.fill}
                                            onChange={(e) => updateObjectProperty('fill', e.target.value)}
                                            className="w-16 h-10 p-1"
                                        />
                                        <Input
                                            value={properties.fill}
                                            onChange={(e) => updateObjectProperty('fill', e.target.value)}
                                            className="flex-1"
                                        />
                                    </div>
                                </div>

                                {/* Text Properties */}
                                {selectedObject.type === 'textbox' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Text Content</Label>
                                            <Input
                                                value={properties.text}
                                                onChange={(e) => {
                                                    updateObjectProperty('text', e.target.value);
                                                }}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Font Size: {properties.fontSize}px</Label>
                                            <Slider
                                                value={[properties.fontSize]}
                                                onValueChange={([value]) => updateObjectProperty('fontSize', value)}
                                                min={8}
                                                max={72}
                                                step={1}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Font Family</Label>
                                            <Select value={properties.fontFamily}
                                                    onValueChange={(value) => updateObjectProperty('fontFamily', value)}>
                                                <SelectTrigger className='w-full'>
                                                    <SelectValue/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Arial">Arial</SelectItem>
                                                    <SelectItem value="Helvetica">Helvetica</SelectItem>
                                                    <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                                                    <SelectItem value="Georgia">Georgia</SelectItem>
                                                    <SelectItem value="Verdana">Verdana</SelectItem>
                                                    <SelectItem value="Impact">Impact</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Font Weight</Label>
                                            <Select value={properties.fontWeight}
                                                    onValueChange={(value) => updateObjectProperty('fontWeight', value)}>
                                                <SelectTrigger className='w-full'>
                                                    <SelectValue/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="normal">Normal</SelectItem>
                                                    <SelectItem value="bold">Bold</SelectItem>
                                                    <SelectItem value="lighter">Light</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </>
                                )}

                                {/* Image Properties */}
                                {selectedObject.type === 'image' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Border Color</Label>
                                            <div className="flex gap-2">
                                                <Input
                                                    type="color"
                                                    value={properties.stroke}
                                                    onChange={(e) => updateObjectProperty('stroke', e.target.value)}
                                                    className="w-16 h-10 p-1"
                                                />
                                                <Input
                                                    value={properties.stroke}
                                                    onChange={(e) => updateObjectProperty('stroke', e.target.value)}
                                                    className="flex-1"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Border Width: {properties.strokeWidth}px</Label>
                                            <Slider
                                                value={[properties.strokeWidth]}
                                                onValueChange={([value]) => updateObjectProperty('strokeWidth', value)}
                                                min={0}
                                                max={20}
                                                step={1}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Border Radius: {properties.borderRadius}px</Label>
                                            <Slider
                                                value={[properties.borderRadius]}
                                                onValueChange={([value]) => {
                                                    updateObjectProperty('rx', value);
                                                    updateObjectProperty('ry', value);
                                                }}
                                                min={0}
                                                max={50}
                                                step={1}
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Shape Properties */}
                                {(selectedObject.type === 'rect' || selectedObject.type === 'circle' || selectedObject.type === 'triangle') && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Stroke Color</Label>
                                            <div className="flex gap-2">
                                                <Input
                                                    type="color"
                                                    value={properties.stroke}
                                                    onChange={(e) => updateObjectProperty('stroke', e.target.value)}
                                                    className="w-16 h-10 p-1"
                                                />
                                                <Input
                                                    value={properties.stroke}
                                                    onChange={(e) => updateObjectProperty('stroke', e.target.value)}
                                                    className="flex-1"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Stroke Width: {properties.strokeWidth}px</Label>
                                            <Slider
                                                value={[properties.strokeWidth]}
                                                onValueChange={([value]) => updateObjectProperty('strokeWidth', value)}
                                                min={0}
                                                max={20}
                                                step={1}
                                            />
                                        </div>

                                        {selectedObject.type === 'rect' && (
                                            <div className="space-y-2">
                                                <Label>Border Radius: {properties.borderRadius}px</Label>
                                                <Slider
                                                    value={[properties.borderRadius]}
                                                    onValueChange={([value]) => {
                                                        updateObjectProperty('rx', value);
                                                        updateObjectProperty('ry', value);
                                                    }}
                                                    min={0}
                                                    max={50}
                                                    step={1}
                                                />
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* Common Properties */}
                                <div className="space-y-2">
                                    <Label>Opacity</Label>
                                    <Slider
                                        value={[selectedObject.opacity * 100]}
                                        onValueChange={([value]) => updateObjectProperty('opacity', value / 100)}
                                        min={0}
                                        max={100}
                                        step={1}
                                    />
                                </div>
                            </div>
                        ) : (
                            // Canvas Properties - Show when no element is selected
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Canvas Background Color</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            type="color"
                                            value={canvasBackgroundColor}
                                            onChange={(e) => updateCanvasBackground(e.target.value)}
                                            className="w-16 h-10 p-1"
                                        />
                                        <Input
                                            value={canvasBackgroundColor}
                                            onChange={(e) => updateCanvasBackground(e.target.value)}
                                            className="flex-1"
                                            placeholder="#ffffff"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default PosterEditor;