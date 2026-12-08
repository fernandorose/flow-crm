import styled from "styled-components";

export const Sidebar = styled.div`
  width: 100%;
  height: 100px;
  padding: 10px;
  display: flex;
  gap: 50px;
  flex-direction: row;
  align-items: center;
  border-block-end: solid 1px #353434;
  /* .menu {
    display: flex;
    gap: 20px;
    li {
      list-style: none;
      cursor: pointer;
      z-index: 1000;
    }
    .profile {
      position: relative;
    }

    .profile:hover + .profile_box {
      display: flex;
    }
    .profile_box {
      display: none;
      position: absolute;
      top: 0;

      &:hover {
        display: flex;
      }

      .content {
        border: solid 1px #353434;
        margin-top: 110px;
      }
    }

    .box {
      padding: 20px;
      width: 300px;
      border-radius: 10px;

      animation: pop 100ms ease-in-out;
    }

    @keyframes pop {
      0% {
        opacity: 0;
        transform: translateY(-10px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
  } */

  .menu {
    display: flex;
    gap: 20px;

    .sidebar_item {
      position: relative;
      list-style: none;

      button,
      a {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }

      .submenu {
        position: absolute;
        top: 100%;
        left: 0;

        width: 200px;
        padding: 20px;

        background: #353434;
        border: 1px solid #353434;
        border-radius: 10px;

        animation: pop 100ms ease-in-out;
      }
    }
  }

  @keyframes pop {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .logout {
    width: 100%;
    background: #272829;
    padding: 10px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    .username {
      font-weight: 600;
    }
    .role {
      /* font-family: var(--condensed-font); */
    }
  }
`;
