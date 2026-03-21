import { useState } from "react";

export default function Accordion() {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggleAccordion = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const accordionData = [
    {
      title: "Aspiring Student Writer",
      content:
        "Hello! I am a student from MAN 1 Banda Aceh and an aspiring writer making an attempt to carve out my midnight thoughts with my own way of words. :) I've been writing since I was a child, and right now, I'm still learning and growing as a writer.",


    },
    {
      title: "Editing & Proofreading",
      content:
        "In addition to creating literary works, I'm particularly drawn to refining people's works through editing and proofreading to bring out the best in their pieces.",
    },
  ];

  return (
    <div className="accordion">
      {accordionData.map((item, index) => {
        const isOpen = openIndexes.includes(index);

        return (
          <div key={index} className="accordion-item">
            <button
              className="accordion-title"
              onClick={() => toggleAccordion(index)}
            >
              {item.title}
              <span>{isOpen ? "−" : "+"}</span>
            </button>

            {isOpen && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}