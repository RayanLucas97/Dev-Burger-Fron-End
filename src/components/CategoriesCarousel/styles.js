import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div`
.carousel-item{
  padding-right: 40px;
}

padding-left: 40px;

`;

export const Title = styled.h2`

font-size: 50px;
font-weight: 800;
color: ${(props) => props.theme.purple};
padding-bottom: 12px; 
position: relative;
text-align: center;

&::after{
  content: "";
  position: absolute;
  bottom: 0;
  width: 56px;
  height: 4px;
  background-color: ${(props) => props.theme.purple};
  left: calc(50% - 28px);

}


`;

export const ContainerItems = styled.div`

  background: url('${(props) => props.$imageUrl}');
  background-position: center;
  background-size: cover;
  border-radius: 20px;

  display: flex;
  align-items: center;
  padding: 20px 10px;
  width: 100%;
  height: 250px;
  margin-top: 40px;

`;

export const CategoryButton = styled(Link)`


color: #FFFFFF;
    background-color: rgba(0,0,0,0.5);
    padding: 10px 30px;
    border-radius: 35px;
    font-size: 22.5px;
    font-weight: 500;
    margin-top: 120px;
    text-decoration: none;


&:hover{
  background-color: ${(props) => props.theme.purple} ;
}

`;
