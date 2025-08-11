FROM HTML:5
WORKDIR /boomtanatat/app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["HTML","index.html"]
