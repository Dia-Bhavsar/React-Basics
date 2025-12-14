import React from "react";

const Title = () => {
  return <h2>This is the title component: Chapter-1</h2>;
};

const titleElement = <h2>This is first title</h2>;
const titleElement2 = () => <h2>This is secone title</h2>;

//component composotion
const Heading = () => {
  return (
    <div>
      <h1>This is Heading - Welcome to Functional Components</h1>
      <Title />
      {/* {Title()} */}
      {titleElement}
      {titleElement2()}
      {Title()}
    </div>
  );
};

export default Heading;
