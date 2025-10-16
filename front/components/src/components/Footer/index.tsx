type FooterProps = {
    text: string;
    children:   React.ReactNode;
};
const Footer = (props: FooterProps) => {
    return (
        <footer>
            <p>{props.text}</p>
            <div>{props.children}</div>
        </footer>
    );
}
export default Footer;