import Card from "../component/card";
function About(){
    return (
        <>
            <div className="container mt-5">
                <h1>About Us</h1>
                <p>Ini adalah halaman About. Kami adalah tim developer yang membangun aplikasi React ini.</p>
                <Card name="Andi" job="Frontend Developer"/>
                <Card name="Siti" job="Ui Designer"/>
                <Card name="Andi" job="Backend Developer"/>
            </div>
        </>
    )
}
export default About;
