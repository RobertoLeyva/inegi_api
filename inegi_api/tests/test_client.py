from __future__ import annotations

import unittest

from inegi_api import Client


class ClientIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = Client()

    def test_values_normalizes_complete_schema(self):
        frame = self.client.values(6200093709, "Sinaloa")
        self.assertEqual(list(frame.columns), ["period", "value", "indicator_id", "indicator", "geography", "frequency", "source"])
        self.assertFalse(frame.empty)
        self.assertTrue(frame["geography"].eq("Sin.-Estatal").all())
        self.assertTrue(frame["indicator_id"].eq("6200093709").all())

    def test_geographic_code_and_name_are_equivalent(self):
        by_code = self.client.values(6200093709, "25")
        by_name = self.client.values(6200093709, "Sinaloa")
        self.assertTrue(by_code[["period", "value"]].equals(by_name[["period", "value"]]))

    def test_search_uses_official_post_endpoint(self):
        results = self.client.search("informal", limit=5)
        self.assertTrue(results)
        self.assertTrue({"INDICADOR", "TITULO"}.issubset(results[0]))

    def test_metadata_is_derived_from_official_series(self):
        metadata = self.client.metadata(6200093709)
        self.assertEqual(metadata["indicator_id"], "6200093709")
        self.assertGreater(metadata["observations"], 0)


if __name__ == "__main__":
    unittest.main()
