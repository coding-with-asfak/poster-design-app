import PosterEditor from "@/components/PosterEditor";
import {useLocation, useNavigate} from "react-router-dom";

const Editor = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const templateId = location.state?.templateId;

    const handleBack = () => {
        navigate("/");
    };

    // Template data - would normally come from API
    const getTemplate = (id: string) => {
        const templates: any = {
            "modern-business": {
                id: "modern-business",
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
            }
        };
        return templates[id];
    };

    const initialTemplate = templateId ? getTemplate(templateId) : undefined;

    return <PosterEditor onBack={handleBack} initialTemplate={initialTemplate}/>;
};

export default Editor;