from inegi_api import Client

client = Client()

df = client.values(6200093709)

print(df)

print()
print(df.attrs)