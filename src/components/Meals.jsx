import { useEffect, useState } from "react";
import MealCard from "./MealCard";
import { TailSpin } from "react-loader-spinner";

const Meals = () => {
  const [fetchedMeals, setFetchedMeals] = useState([]);
  const [loadingState, setLoadingState] = useState(false);

  useEffect(() => {
    const handleFetchMeal = async () => {
      try {
        setLoadingState(true);
        const response = await fetch("http://localhost:3000/meals");
        const data = await response.json();
        console.log(data);
        setFetchedMeals(data);
      } catch (error) {
        console.log(error.message);
      }

      setLoadingState(false);
    };

    handleFetchMeal();
  }, []);

  return (
    <div id="meals">
      {loadingState ? (
        <div
          style={{
            margin: "0 auto",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TailSpin color="#ffc404" />
        </div>
      ) : (
        fetchedMeals &&
        fetchedMeals.map((meal) => (
          <MealCard
            key={meal.id}
            id={meal.id}
            name={meal.name}
            price={meal.price}
            desc={meal.description}
            image={meal.image}
          />
        ))
      )}
    </div>
  );
};

export default Meals;
