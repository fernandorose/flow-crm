import SideBar from "../../components/sidebar";
import Layout from "../../layouts/default";
import { Main } from "./styles";

const Home = () => {
  return (
    <Layout title="Home">
      <Main>
        <SideBar />
      </Main>
    </Layout>
  );
};

export default Home;
