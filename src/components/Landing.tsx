import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {ArrowRight, Component, Download, Layers, LayoutTemplate, Menu, Palette, Play, Star, Zap} from "lucide-react";

interface LandingProps {
    onCreatePoster: () => void;
    onSelectTemplate?: (templateId: string) => void;
}

const Landing = ({onCreatePoster, onSelectTemplate}: LandingProps) => {
    const features = [
        {
            icon: <Palette className="w-8 h-8"/>,
            title: "Intuitive Design Tools",
            description: "Drag, drop, and customize elements with ease using our professional design interface."
        },
        {
            icon: <Layers className="w-8 h-8"/>,
            title: "Rich Element Library",
            description: "Access text, shapes, images, and more to bring your poster ideas to life."
        },
        {
            icon: <Download className="w-8 h-8"/>,
            title: "High-Quality Export",
            description: "Download your designs in PNG or JPG format with professional quality."
        }
    ];

    const stats = [
        {number: "50K+", label: "Posters Created"},
        {number: "10K+", label: "Happy Users"},
        {number: "99%", label: "Satisfaction Rate"}
    ];

    const templates = [
        {
            id: "modern-business",
            title: "Modern Business",
            category: "Business",
            preview: "/api/placeholder/300/400",
            isPopular: true
        },
        {
            id: "event-poster",
            title: "Event Poster",
            category: "Events",
            preview: "/api/placeholder/300/400",
            isPopular: false
        },
        {
            id: "vintage-style",
            title: "Vintage Style",
            category: "Vintage",
            preview: "/api/placeholder/300/400",
            isPopular: true
        },
        {
            id: "minimalist",
            title: "Minimalist",
            category: "Design",
            preview: "/api/placeholder/300/400",
            isPopular: false
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-hero">
            {/* Navigation */}
            <nav
                className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
                <div className="px-6 py-4 mx-auto max-w-[1350px]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Component/>
                            <span className="text-xl font-heading font-bold">PosterStudio</span>
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#features"
                               className="text-black hover:text-foreground transition-colors">Features</a>
                            <a href="#templates"
                               className="text-black hover:text-foreground transition-colors">Templates</a>
                            <a href="#pricing"
                               className="text-black hover:text-foreground transition-colors">Pricing</a>
                        </div>

                        <div className="flex items-center space-x-4">
                            <Button variant="ghost" className="hidden md:flex cursor-pointer">Sign In</Button>
                            <Button onClick={onCreatePoster} className="bg-black cursor-pointer">Get Started</Button>
                            <Button variant="ghost" size="sm" className="md:hidden">
                                <Menu className="w-5 h-5"/>
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 mx-auto max-w-[1350px]">
                <div className="container mx-auto px-6 py-20">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8 animate-scale-in">
                            <div className="space-y-4">
                                <h1 className="text-4xl sm:text-5xl text-center md:text-left lg:text-6xl font-heading font-bold leading-tight">
                                    Create Stunning
                                    <span className="text-gradient block">
                    Posters in Minutes
                  </span>
                                </h1>
                                <p className="sm:text-xl text-center md:text-left text-base text-black max-w-lg">
                                    Professional poster design made simple. Drag, drop, customize, and export beautiful
                                    designs with our powerful yet intuitive editor.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    size="lg"
                                    className="btn-hero text-lg gap-2.5 px-8 py-6 group"
                                    onClick={onCreatePoster}
                                >
                                    <Zap className="size-4.5"/>
                                    Create Your Poster
                                    <ArrowRight
                                        className="size-4.5 group-hover:translate-x-1 transition-transform"/>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="text-lg px-8 gap-2.5 py-6 hover-lift"
                                    onClick={() => document.getElementById('templates')?.scrollIntoView({behavior: 'smooth'})}
                                >
                                    <LayoutTemplate className='size-4.5'/>
                                    View Templates
                                </Button>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 pt-3">
                                {stats.map((stat, index) => (
                                    <div key={index} className="text-center bg-gray-50 py-5 rounded-lg">
                                        <div className="text-2xl font-bold text-primary">{stat.number}</div>
                                        <div className="text-sm text-black">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative animate-float hidden md:block">
                            <div className="relative rounded-3xl shadow-glow hover-lift w-full bg-white p-6">
                                {/* Mock Editor Interface */}
                                <div className="flex h-[470px] bg-gray-200 rounded-lg overflow-hidden">
                                    {/* Left Panel */}
                                    <div
                                        className="w-20 bg-gray-50 border-r border-border/40 flex flex-col items-center py-4 space-y-3">
                                        <div
                                            className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                            <Palette className="w-4 h-4 text-primary"/>
                                        </div>
                                        <div
                                            className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                                            <Layers className="w-4 h-4"/>
                                        </div>
                                        <div
                                            className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                                            <Download className="w-4 h-4 text-success"/>
                                        </div>
                                    </div>
                                    {/* Canvas Area */}
                                    <div className="flex-1 bg-canvas-bg p-8 flex items-center justify-center">
                                        <div
                                            className="bg-white rounded-lg shadow-card p-6 w-64 h-64 flex flex-col items-center justify-center space-y-4">
                                            <div className="w-full h-6 bg-gray-50 rounded opacity-80"></div>
                                            <div className="w-16 h-16 bg-gray-200/20 rounded-full"></div>
                                            <div className="w-3/4 h-4 bg-muted rounded"></div>
                                            <div className="w-1/2 h-4 bg-muted rounded"></div>
                                        </div>
                                    </div>
                                    {/* Right Panel */}
                                    <div className="w-20 bg-gray-50 border-l border-border/40 p-2 space-y-2">
                                        <div className="w-full h-3 bg-muted rounded"></div>
                                        <div className="w-full h-3 bg-muted rounded"></div>
                                        <div className="w-full h-3 bg-primary/20 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-background/50 backdrop-blur-sm mx-auto max-w-[1350px]">
                <div className="container mx-auto px-6">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-4xl font-heading font-bold">
                            Everything You Need to Create
                        </h2>
                        <p className="text-xl text-black max-w-2xl mx-auto">
                            Our comprehensive design suite provides all the tools you need to bring your creative vision
                            to life.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <Card key={index}
                                  className="p-8 bg-gray-50 cursor-pointer border-0 shadow-card hover-lift group">
                                <div className="text-primary mb-4 group-hover:scale-105 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-black leading-relaxed">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Templates Section */}
            <section id="templates" className="py-20 mx-auto max-w-[1350px]">
                <div className="container mx-auto px-6">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-4xl font-heading font-bold">
                            Pre-built Templates
                        </h2>
                        <p className="text-xl text-black max-w-2xl mx-auto">
                            Jump-start your design with our professionally crafted templates. Click any template to
                            start editing immediately.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {templates.map((template) => (
                            <Card
                                key={template.id}
                                className="group cursor-pointer overflow-hidden border-0 shadow-card hover-lift bg-gray-200"
                                onClick={() => {
                                    if (onSelectTemplate) {
                                        onSelectTemplate(template.id);
                                    } else {
                                        onCreatePoster();
                                    }
                                }}
                            >
                                <div className="relative">
                                    {template.isPopular && (
                                        <Badge
                                            className="absolute -top-2 left-3 z-10 bg-gradient-primary text-black border-0">
                                            <Star className="w-3 h-3 mr-1"/>
                                            Popular
                                        </Badge>
                                    )}
                                    <div
                                        className="h-[240px] bg-gradient-hero rounded-t-lg flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                                        <div className="relative z-10 text-center space-y-3">
                                            <div
                                                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                                                <Play className="w-6 h-6"/>
                                            </div>
                                            <p className="font-medium">Preview Design</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-4 px-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold">{template.title}</h3>
                                            <p className="text-sm text-black">{template.category}</p>
                                        </div>
                                        <Button size="default" variant="default">
                                            Edit Template
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button onClick={onCreatePoster} className="bg-black cursor-pointer px-6 h-[45px]">
                            Browse All Templates
                        </Button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <h2 className="text-4xl font-heading font-bold">
                            Ready to Start Creating?
                        </h2>
                        <p className="text-xl text-black">
                            Join thousands of designers who trust our platform for their poster creation needs.
                        </p>
                        <Button
                            size="lg"
                            className="btn-hero text-lg !px-6 gap-3 py-6 group"
                            onClick={onCreatePoster}
                        >
                            <Palette className="size-5"/>
                            Launch Design Studio
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;