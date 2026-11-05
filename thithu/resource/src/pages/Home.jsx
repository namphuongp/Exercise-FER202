import React, { useEffect, useState } from "react";
import { Row, Col, Button,  Form, Table } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState([]);
  const API = "http://localhost:9999/recipes";
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [selectedTag, setSelectedTag] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState([]);
  const [selectedMealType, setSelectedMealType] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const loadRecipe = async () => {
    try {
      const res = await axios.get(API);
      setRecipe(res.data);
    } catch (err) {
      setApiError("Failed to fetch.");
      console.error(err);
    }
  };
  useEffect(() => {
    loadRecipe();
  }, []);
  const uniqueTags = [...new Set(recipe.flatMap((recipe) => recipe.tags))];
  const cuisine = [...new Set(recipe.map((recipe) => recipe.cuisine))];
  const mealType = [...new Set(recipe.flatMap((recipe) => recipe.mealType))];

  const handleTagChange = (tag) => {
    if (selectedTag.includes(tag)) {
      setSelectedTag(selectedTag.filter((t) => t !== tag));
    } else {
      setSelectedTag([...selectedTag, tag]);
    }
  };

  const handleCuisineChange = (cuisine) => {
    if (selectedCuisine.includes(cuisine)) {
      setSelectedCuisine(selectedCuisine.filter((c) => c !== cuisine));
    } else {
      setSelectedCuisine([...selectedCuisine, cuisine]);
    }
  };

  const handleMealTypeChange = (type) => {
    if (selectedMealType.includes(type)) {
      setSelectedMealType(selectedMealType.filter((m) => m !== type));
    } else {
      setSelectedMealType([...selectedMealType, type]);
    }
  };

  const filteredProducts = recipe.filter((res) => {
    const matchText =
      !searchTerm || res.name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchTags =
      selectedTag.length === 0 ||
      selectedTag.every((tag) => res.tags?.includes(tag));

    const matchCuisine =
      selectedCuisine.length === 0 || selectedCuisine.includes(res.cuisine);

    const matchMealType =
      selectedMealType.length === 0 ||
      selectedMealType.some((type) => res.mealType?.includes(type));
    return matchText && matchTags && matchCuisine && matchMealType;
  });
  return (
    <div>
      <h2 className="text-center">RECIPES FORUM</h2>
      <Row>
        <Col md="2">
          <div
            className=""
            style={{
              height: "600px",
              borderRight: "1px solid",
            }}
          >
            <h3 className="text-center">Cuisine</h3>
            <div className="mt-2" style={{ marginLeft: "70px" }}>
              {cuisine.map((cuisine) => (
                <div key={cuisine} className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`cuisine-${cuisine}`}
                    checked={selectedCuisine.includes(cuisine)}
                    onChange={() => handleCuisineChange(cuisine)}
                  />
                  <label className="form-check-label">{cuisine}</label>
                </div>
              ))}
            </div>

            <h3 className="text-center mt-3">Meal Type</h3>
            <div className="mt-2" style={{ marginLeft: "70px" }}>
              {mealType.map((meal) => (
                <div key={meal} className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`mealtype-${meal}`}
                    checked={selectedMealType.includes(meal)}
                    onChange={() => handleMealTypeChange(meal)}
                  />
                  <label className="form-check-label">{meal}</label>
                </div>
              ))}
            </div>
          </div>
        </Col>
        <Col xs={8}>
          <Row className="d-flex justify-content-center">
            <Form.Control
              type="text"
              placeholder="Enter Recipe Name to search..."
              className="mt-3"
              style={{ maxWidth: "500px" }}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Row>
          <div className="d-flex justify-content-end">
            <Button onClick={() => navigate("/recipe/create")}>
              Create Recipe
            </Button>
          </div>
          <div className="mt-4">
            <div>
              <Table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Recipes</th>
                    <th>Cuisine</th>
                    <th>MealType</th>
                    <th>Tags</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((res) => (
                    <tr>
                      <td>
                        <img
                          src={`/images/${res.image}`}
                          alt={res.name}
                          style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                              "https://via.placeholder.com/80?text=No+Image";
                          }}
                        />
                      </td>
                      <td>
                        <h5>{res.name}</h5>
                        <p>Peperation time: {res.prepTimeMinutes} minutes</p>
                        <p>Cook time: {res.cookTimeMinutes} minutes</p>
                      </td>
                      <td>{res.cuisine}</td>
                      <td>{res.mealType.join("; ")}</td>
                      <td> {res.tags.join("; ")}</td>
                      <td>{res.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </Col>
        <Col md="2">
          <div
            className=""
            style={{
              height: "600px",
              borderLeft: "1px solid",
            }}
          >
            <h3 className="text-center mt-3">Tags</h3>
            <div className="mt-2" style={{ marginLeft: "70px" }}>
              {uniqueTags.map((tag) => (
                <div key={tag} className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`tag-${tag}`}
                    checked={selectedTag.includes(tag)}
                    onChange={() => handleTagChange(tag)}
                  />
                  <label className="form-check-label">{tag}</label>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default Home;
