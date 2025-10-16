  interface TitleProps {
    title: string;
    children: React.ReactNode;
  }
const Header = (props: TitleProps) => {
    return (
        <header>
            <h1>{props.title}</h1>
            <div>{props.children}</div>
        </header>
    );
}
export default Header;