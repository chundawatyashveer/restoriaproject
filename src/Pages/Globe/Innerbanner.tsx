import React from 'react';
import bannerImage1 from '../../assets/images/background/banner-image-1.jpg'

interface InnerbannerProps {
  title: string;
  bannerImage?: string;
}

const Innerbanner: React.FC<InnerbannerProps> = ({ title, bannerImage }) => {
  return (
    <div>
      <section className="inner-banner">
        <div
          className="image-layer"
          style={{ backgroundImage: `url(${bannerImage || bannerImage1})` }}
        />
        <div className="auto-container">
          <div className="inner">
            <h1>{title}</h1>
            <div className="sub_text">
              <p>
                A taste of perfection in every dish -{" "}
                <span className="primary-color">
                  fine dining with a modern twist.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Innerbanner;