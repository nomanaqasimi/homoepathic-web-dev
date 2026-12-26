import CategoryCard from "./components/cards/CategoryCard";

function App() {
  return (
    <><div className="w-full min-h-screen flex flex-col justify-center items-center">
      <CategoryCard
        image="/categoryImages/image.png"
        title="Primary Solutions"
        description="The primary solutions with good quality and affordable pricing"
      />
      </div>
    </>
  );
}

export default App;