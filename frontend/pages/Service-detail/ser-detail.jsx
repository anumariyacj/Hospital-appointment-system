import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './ser-detail.css';
import axios from '../../utilis/axios';

const SerDetail = () => {
  const [details, setdetails] = useState({});
  const { id } = useParams();

  const getdetail = async () => {
    const response = await axios.get('/service/' + id);
    setdetails(response.data);
  };

  useEffect(() => {
    getdetail();
  }, [id]);
  return (
    <>
      <div className="ser-details">
        <div className="ser-image">
          <img src={details.image} alt="" />
          <p className="ser-name">{details.name}</p>
        </div>

        <div className="ser-description">
          <h2>About Service</h2>
          <p>{details.description}</p>
        </div>
        <hr />
        <div className="features">
          <h2>Features of Service</h2>
          <ul>
            {details.keyfeatures
              ?.split('*')
              .filter(Boolean)
              .map((feature, index) => (
                <li>{feature.trim()}</li>
              ))}
          </ul>
        </div>
        <hr />
        <div className="benefit">
          <h2>Benefits of Service</h2>
          <ul>
            {details.benefits
              ?.split('*')
              .filter(Boolean)
              .map((benefit, index) => (
                <li>{benefit.trim()}</li>
              ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default SerDetail;
