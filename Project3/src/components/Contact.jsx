import { Link } from "react-router-dom"

function Contact() {

    const linkStyle = {
        margin: "10px",
        textDecoration: "none",
        fontWeight: "bold",
        color: "#333"
    }

    const containerStyle = {
        textAlign: "center",
        fontFamily: "Arial, sans-serif"
    }

    const cardStyle = {
        margin: "20px auto",
        padding: "20px",
        width: "320px",
        border: "2px solid #ccc",
        borderRadius: "12px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0px 4px 8px rgba(0,0,0,0.1)"
    }

    const imageStyle = {
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        marginBottom: "15px"
    }

    const textStyle = {
        textAlign: "left",
        marginLeft: "20px"
    }

    return (
        <>
            <div style={containerStyle}>
                <Link to="/" style={linkStyle}>Main</Link>
                <Link to="/home" style={linkStyle}>Home</Link>
                <Link to="/about" style={linkStyle}>About</Link>
                <Link to="/contact" style={linkStyle}>Contact</Link>

                <h1>Contact Details</h1>

                <div style={cardStyle}>
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCVk34DPmi_H0yY1SBbd61RJi4WfegVpcwGA&s"
                        alt="Profile"
                        style={imageStyle}
                    />

                    <div style={textStyle}>
                        <p><b>ID Number:</b>2500031136</p>
                        <p><b>Name:</b> Jonnala Lakshmi Charitha</p>
                        <p><b>Address:</b> Andhra Pradesh</p>
                        <p><b>Email:</b>Charitha@gmail.com</p>
                        <p><b>Phone:</b>1212121212</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact