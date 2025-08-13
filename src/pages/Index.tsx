import Landing from "@/components/Landing";
import {useNavigate} from "react-router-dom";

const Index = () => {
    const navigate = useNavigate();

    const handleCreatePoster = () => {
        navigate("/editor");
    };

    const handleSelectTemplate = (templateId: string) => {
        navigate("/editor", {state: {templateId}});
    };

    return <Landing onCreatePoster={handleCreatePoster} onSelectTemplate={handleSelectTemplate}/>;
};

export default Index;
