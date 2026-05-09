import { Card, CardActionArea, CardContent, CardMedia, Typography } from "@mui/material";

function CardPro() {
  return (
    <Card sx={{ maxWidth: 345}}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="250"
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAPZtjzQdverRm37KEEPcMAKpuBMXGU-427A&s"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Stranger Things
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Stranger Things is a science fiction horror drama television series created by the Duffer Brothers. It premiered on Netflix on July 15, 2016.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default CardPro;