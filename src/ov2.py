import sys,time,pyarrow.dataset as ds,pyarrow.fs as fs,pyarrow.compute as pc,pyarrow.parquet as pq,os
t,th=sys.argv[1:]
s=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY'))
t0=time.time()
d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={th}/type={t}/',filesystem=s,format='parquet')
x0,y0,x1,y1=-66.662,45.934,-66.622,45.958
f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
print(t,len(d.files),flush=True)
r=d.to_table(filter=f);pq.write_table(r,f'data/{t}.parquet');print(t,r.num_rows,time.time()-t0,flush=True)
