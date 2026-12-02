"use client";


interface StatementSlideProps {
  text: string;
}

export const StatementSlide = ({ text }: StatementSlideProps) => {
  return (
    <div>
      <h3 className="text-base sm:text-lg md:text-xl font-bold tracking-tight leading-relaxed text-white">
        {text}
      </h3>
    </div>
  );
};
