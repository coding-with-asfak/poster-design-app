import {Card} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Play, Star} from "lucide-react";

interface Template {
    id: string;
    title: string;
    category: string;
    isPopular: boolean;
    elements: Array<{
        type: 'text' | 'rect' | 'circle';
        props: any;
    }>;
}

interface TemplatesProps {
    onSelectTemplate: (template: Template) => void;
}

const Templates = ({onSelectTemplate}: TemplatesProps) => {
    const templates: Template[] = [
        {
            id: "modern-business",
            title: "Modern Business",
            category: "Business",
            isPopular: true,
            elements: [
                {
                    type: 'text',
                    props: {
                        text: 'BUSINESS CONFERENCE',
                        left: 100,
                        top: 80,
                        fontSize: 32,
                        fontWeight: 'bold',
                        fill: '#1a1a1a'
                    }
                },
                {
                    type: 'text',
                    props: {
                        text: 'Join us for an exclusive networking event',
                        left: 100,
                        top: 140,
                        fontSize: 16,
                        fill: '#666666'
                    }
                },
                {
                    type: 'rect',
                    props: {
                        left: 100,
                        top: 200,
                        width: 200,
                        height: 8,
                        fill: '#6366f1',
                        rx: 4,
                        ry: 4
                    }
                }
            ]
        },
        {
            id: "event-poster",
            title: "Event Poster",
            category: "Events",
            isPopular: false,
            elements: [
                {
                    type: 'circle',
                    props: {
                        left: 200,
                        top: 100,
                        radius: 60,
                        fill: '#ec4899'
                    }
                },
                {
                    type: 'text',
                    props: {
                        text: 'MUSIC FESTIVAL',
                        left: 100,
                        top: 200,
                        fontSize: 28,
                        fontWeight: 'bold',
                        fill: '#1a1a1a'
                    }
                },
                {
                    type: 'text',
                    props: {
                        text: 'Summer 2024',
                        left: 100,
                        top: 240,
                        fontSize: 18,
                        fill: '#666666'
                    }
                }
            ]
        },
        {
            id: "vintage-style",
            title: "Vintage Style",
            category: "Vintage",
            isPopular: true,
            elements: [
                {
                    type: 'rect',
                    props: {
                        left: 80,
                        top: 60,
                        width: 240,
                        height: 180,
                        fill: '#f4f4f4',
                        stroke: '#8b4513',
                        strokeWidth: 3,
                        rx: 0,
                        ry: 0
                    }
                },
                {
                    type: 'text',
                    props: {
                        text: 'VINTAGE',
                        left: 150,
                        top: 120,
                        fontSize: 24,
                        fontWeight: 'bold',
                        fill: '#8b4513'
                    }
                },
                {
                    type: 'text',
                    props: {
                        text: 'Est. 1950',
                        left: 170,
                        top: 160,
                        fontSize: 14,
                        fill: '#8b4513'
                    }
                }
            ]
        },
        {
            id: "minimalist",
            title: "Minimalist",
            category: "Design",
            isPopular: false,
            elements: [
                {
                    type: 'text',
                    props: {
                        text: 'MINIMAL',
                        left: 150,
                        top: 150,
                        fontSize: 36,
                        fontWeight: 'normal',
                        fill: '#000000'
                    }
                },
                {
                    type: 'rect',
                    props: {
                        left: 150,
                        top: 200,
                        width: 80,
                        height: 2,
                        fill: '#000000'
                    }
                }
            ]
        }
    ];

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
                <Card
                    key={template.id}
                    className="group cursor-pointer overflow-hidden border-0 shadow-card hover-lift bg-gradient-card"
                    onClick={() => onSelectTemplate(template)}
                >
                    <div className="relative">
                        {template.isPopular && (
                            <Badge className="absolute top-3 left-3 z-10 bg-gradient-primary text-white border-0">
                                <Star className="w-3 h-3 mr-1"/>
                                Popular
                            </Badge>
                        )}
                        <div
                            className="aspect-[3/4] bg-gradient-hero rounded-t-lg flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                            <div className="relative z-10 text-center space-y-3">
                                <div
                                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                                    <Play className="w-6 h-6 text-white"/>
                                </div>
                                <p className="text-white font-medium">Preview Design</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">{template.title}</h3>
                                <p className="text-sm text-muted-foreground">{template.category}</p>
                            </div>
                            <Button size="sm" variant="ghost"
                                    className="opacity-0 group-hover:opacity-100 transition-opacity">
                                Edit
                            </Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default Templates;